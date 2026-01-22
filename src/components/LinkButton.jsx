export default function LinkButton({ href, children }) {
  return (
    <a href={href} className="text-white font-bold text-sm bg-grey-700 inline-block py-3 px-4 rounded hover:bg-green hover:text-grey-900 text-center">
      {children}
    </a>
  );
}
