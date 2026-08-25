interface LinkProps {
   href: string;
   children: React.ReactNode;
}
function Link({ href, children }: LinkProps) {
   return (
      <a
         href={href}
         className='cursor-pointer underline decoration-red decoration-2 underline-offset-2 hover:text-red'
      >
         {children}
      </a>
   );
}

export { Link };
