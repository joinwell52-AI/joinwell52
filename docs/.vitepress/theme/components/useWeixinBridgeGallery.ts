import { nextTick, ref } from 'vue'

export function useWeixinBridgeGallery() {
  const dialog = ref<HTMLDialogElement | null>(null)
  const source = ref('')
  const description = ref('')
  const fullWidth = ref(false)
  const zoomed = ref(false)
  let opener: HTMLButtonElement | null = null

  async function openPicture(event: MouseEvent) {
    if (!(event.target instanceof Element)) return
    const button = event.target.closest<HTMLButtonElement>('button.pic')
    const picture = button?.querySelector('img')
    if (!button || !picture || !dialog.value) return
    opener = button
    source.value = picture.currentSrc || picture.src
    description.value = picture.alt
    fullWidth.value = Boolean(button.closest('#cfm'))
    zoomed.value = false
    await nextTick()
    dialog.value.showModal()
    dialog.value.scrollTo(0, 0)
  }

  function closePicture() {
    dialog.value?.close()
  }

  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === dialog.value) closePicture()
  }

  function returnFocus() {
    opener?.focus()
  }

  return { dialog, source, description, fullWidth, zoomed, openPicture, closePicture, closeOnBackdrop, returnFocus }
}
