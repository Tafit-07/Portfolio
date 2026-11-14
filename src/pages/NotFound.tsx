export default function NotFound() {
  return (
    <div className="flex absolute top-0 z-9000 justify-center items-center h-dvh w-dvw flex-col bg-dark text-light">
      <h1 className="text-5xl font-roboto font-black">404 - Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}
