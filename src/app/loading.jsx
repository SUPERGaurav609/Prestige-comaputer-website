export default function Loading() {
  return (
    <div className="w-full min-h-[45vh] flex items-center justify-center py-12 bg-white">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-3 border-[#F5F5F7] border-t-action-red animate-spin" />
      </div>
    </div>
  )
}
