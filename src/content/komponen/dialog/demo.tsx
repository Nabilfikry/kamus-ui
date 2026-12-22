import { Dialog } from 'radix-ui'

export default function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="h-9 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground">
        Hapus proyek
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/65" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-1/2 rounded-2xl border bg-popover p-6 shadow-2xl outline-none">
          <Dialog.Title className="text-lg font-semibold">Hapus proyek “Toko Kopi”?</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-muted-foreground">
            Semua berkas di dalamnya ikut terhapus dan tidak bisa dikembalikan.
          </Dialog.Description>
          <div className="mt-6 flex justify-end gap-2">
            <Dialog.Close className="h-9 rounded-full bg-muted px-4 text-sm font-medium">Batal</Dialog.Close>
            <Dialog.Close className="h-9 rounded-full bg-red-700 px-4 text-sm font-medium text-white">Hapus proyek</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
