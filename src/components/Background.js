export default function Background() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="relative h-full w-full [&>div]:absolute [&>div]:inset-0 [&>div]:bg-[radial-gradient(circle_at_center,#FFF991,transparent)] [&>div]:opacity-60 [&>div]:mix-blend-multiply">
        <div></div>
      </div>
    </div>
  );
}