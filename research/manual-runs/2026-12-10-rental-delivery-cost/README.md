# 同一张对账工单，为什么换个顺序就看不出谁更省了？

CodeFlowMu 的汽车租赁对账实验在同一组任务上对比两套配置。首轮中档请求少用约 13% 的 token，交换顺序后排名反转。12 单全部一次验收通过，两轮合并后的每单平均用量相差约 0.045%。

- [中文文章](article.zh.md) · [English article](article.en.md)
- [实验方法与统计](report.md) · [首轮回执](results-204950-6374a3.json) · [换序回执](results-205057-4e8baa.json)
- [参考复算与汇总脚本](summarize.py)

在本目录执行 `python summarize.py results-204950-6374a3.json results-205057-4e8baa.json` 可以独立复算验收参考和用量汇总。
