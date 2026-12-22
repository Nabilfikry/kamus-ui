import { AlertDialog } from 'radix-ui'

export default function ConfirmDelete() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger className="h-10 rounded-full border border-chart-4/50 px-5 text-sm font-medium hover:bg-chart-4/10">
        Hapus proyek
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(24rem,calc(100vw-2rem))] -translate-1/2 rounded-2xl border bg-popover p-6 shadow-xl">
          <AlertDialog.Title className="font-semibold">Hapus proyek Kopi Senja?</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm text-muted-foreground">
            24 file dan riwayatnya akan hilang permanen.
          </AlertDialog.Description>
          <div className="mt-6 flex justify-end gap-2 text-sm font-medium">
            <AlertDialog.Cancel className="h-9 rounded-full bg-muted px-4">Batal</AlertDialog.Cancel>
            <AlertDialog.Action className="h-9 rounded-full bg-[#be185d] px-4 text-white">Hapus proyek</AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
