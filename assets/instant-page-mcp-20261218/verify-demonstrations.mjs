import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import assert from 'node:assert/strict';

const packageRoot = resolve(process.argv[2]);
const { createPageService } = await import(pathToFileURL(join(packageRoot, 'src/service.mjs')));
const getExample = async (name) => JSON.parse(await readFile(join(packageRoot, 'examples', name), 'utf8'));

async function runCase(context, specification, submission, invalidSubmission, previewPath) {
  const directory = await mkdtemp(join(tmpdir(), 'ipm-article-check-'));
  const contextFile = join(directory, 'context.json');
  await writeFile(contextFile, JSON.stringify(context));
  const capability = randomBytes(32).toString('base64url');
  const service = createPageService({ directory: join(directory, 'pages'), contextFile, capability });
  const port = await service.listen(0);
  const client = spawn(process.execPath, [join(packageRoot, 'src/mcp.mjs')], {
    env: { ...process.env, PAGE_MCP_PORT: String(port), PAGE_MCP_CAPABILITY: capability },
    stdio: ['pipe', 'pipe', 'inherit'], windowsHide: true,
  });
  const ended = once(client, 'exit');
  const lines = createInterface({ input: client.stdout })[Symbol.asyncIterator]();
  let sequence = 0;
  const send = (value) => client.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...value }) + '\n');
  async function rpc(method, params) {
    const id = ++sequence;
    send({ id, method, params });
    const { value } = await lines.next();
    const message = JSON.parse(value);
    assert.equal(message.id, id);
    assert.ok(message.result, 'Expected an MCP response');
    return message.result;
  }
  async function call(name, args) {
    const result = await rpc('tools/call', { name, arguments: args });
    assert.ok(!result.isError, `${name} failed: ${result.structuredContent?.code}`);
    return result.structuredContent;
  }
  try {
    await rpc('initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'ipm-article-check', version: '1.0.0' } });
    send({ method: 'notifications/initialized' });
    const tools = (await rpc('tools/list', {})).tools.map(t => t.name);
    const page = await call('generate_interaction_page', specification);
    const html = await (await fetch(page.url)).text();
    if (previewPath) await writeFile(previewPath, html);
    const token = html.match(/name="form_token" value="([^"]+)"/)?.[1];
    assert.ok(token);
    const origin = new URL(page.url).origin;
    const before = await call('get_interaction_result', { page_id: page.page_id });
    async function submit(values) {
      const form = new URLSearchParams({ form_token: token, ...values });
      return fetch(`${origin}/p/${page.page_id}/submit`, { method: 'POST', headers: { origin }, body: form, redirect: 'manual' });
    }
    const invalid = invalidSubmission ? (await submit(invalidSubmission)).status : null;
    if (invalid !== null) assert.ok(invalid >= 400 && invalid < 500);
    const submitted = await submit(submission);
    assert.equal(submitted.status, 303);
    const receipt = await call('get_interaction_result', { page_id: page.page_id });
    assert.equal(receipt.state, 'submitted');
    assert.equal(receipt.submission.reference, submission.action);
    return { tools, before_state: before.state, submitted_http: submitted.status, invalid_http: invalid, receipt: { state: receipt.state, submission: receipt.submission } };
  } finally {
    client.stdin.end();
    await ended;
    await service.close();
    await rm(directory, { recursive: true, force: true });
  }
}

const visitContext = await getExample('context.json');
const visitSpec = await getExample('page-other.json');
const visitSubmission = { action: 'record-visit', 'field.visit-date': '2026-12-15', 'field.visit-time': '14:00–15:00', 'field.visit-count': '3', 'field.visit-note': '请安排一名产品讲解员' };
const visit = await runCase(visitContext, visitSpec, visitSubmission, { ...visitSubmission, 'field.visit-count': '7' });
assert.deepEqual(visit.receipt.submission.values, { 'visit-date': '2026-12-15', 'visit-time': '14:00–15:00', 'visit-count': 3, 'visit-note': '请安排一名产品讲解员' });

const approvalContext = await getExample('approval-context.json');
approvalContext.facts.apply_summary.items = [
  { label: '单号', value: 'PO-20261208-01' }, { label: '申请人', value: '示例经办人' },
  { label: '部门', value: '行政部' }, { label: '合计金额', value: '¥ 12,800.00' },
];
approvalContext.tables.apply_items.columns = { item: '品名', price: '单价', qty: '数量', amount: '小计' };
approvalContext.tables.apply_items.rows = [
  { item: '显示器', price: '2,000 元/台', qty: 4, amount: '¥ 8,000.00' },
  { item: '扩展坞', price: '800 元/个', qty: 6, amount: '¥ 4,800.00' },
];
const approvalSpec = await getExample('page-approval.json');
const approval = await runCase(approvalContext, approvalSpec, { action: 'reject_order', 'field.comment': '请补充扩展坞的第二份报价' });
assert.equal(approval.receipt.submission.values.comment, '请补充扩展坞的第二份报价');
console.log(JSON.stringify({ version: '0.8.0', visit, approval }, null, 2));

if (process.argv[3]) {
  const directory = resolve(process.argv[3]);
  const englishVisitContext = structuredClone(visitContext);
  englishVisitContext.fields['visit-date'].label = 'Visit date';
  englishVisitContext.fields['visit-time'].label = 'Available time slot';
  englishVisitContext.fields['visit-count'].label = 'Number of visitors';
  englishVisitContext.fields['visit-note'].label = 'Reception notes';
  englishVisitContext.actions['record-visit'].label = 'Submit visit request';
  const englishVisitSpec = structuredClone(visitSpec);
  englishVisitSpec.specification.title = 'Showroom visit request';
  englishVisitSpec.specification.purpose = 'Select the date, time slot and group size. Reception staff will confirm availability.';
  englishVisitSpec.specification.appearance = { locale: 'en' };
  englishVisitSpec.specification.blocks[0].text = 'One morning slot and one afternoon slot are available. Maximum 6 people per group. Wait for final confirmation before travelling.';
  await runCase(englishVisitContext, englishVisitSpec, visitSubmission, undefined, join(directory, 'ipm-visit-en.html'));

  const englishApprovalContext = structuredClone(approvalContext);
  englishApprovalContext.facts.apply_summary.label = 'Purchase request summary';
  englishApprovalContext.facts.apply_summary.items = [
    { label: 'Order', value: 'PO-20261208-01' }, { label: 'Requested by', value: 'Demo requester' },
    { label: 'Department', value: 'Administration' }, { label: 'Total', value: '¥ 12,800.00' },
  ];
  englishApprovalContext.tables.apply_items = {
    label: 'Purchase items', columns: { item: 'Item', price: 'Unit price', qty: 'Quantity', amount: 'Subtotal' }, rows: [
      { item: 'Monitor', price: '¥ 2,000', qty: 4, amount: '¥ 8,000.00' },
      { item: 'Docking station', price: '¥ 800', qty: 6, amount: '¥ 4,800.00' },
    ],
  };
  englishApprovalContext.actions.approve_order.label = 'Approve';
  englishApprovalContext.actions.reject_order.label = 'Return for revision';
  const englishApprovalSpec = structuredClone(approvalSpec);
  englishApprovalSpec.specification.title = 'Purchase approval (PO-20261208-01)';
  englishApprovalSpec.specification.purpose = 'Review the purchase summary and items, then enter a comment and choose an action.';
  englishApprovalSpec.specification.appearance.locale = 'en';
  englishApprovalSpec.specification.fields[0].label = 'Approval comments';
  await runCase(englishApprovalContext, englishApprovalSpec, { action: 'reject_order', 'field.comment': 'Please obtain a second quotation for the docking stations.' }, undefined, join(directory, 'ipm-purchase-en.html'));
}
