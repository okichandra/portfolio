"use-client";
import Link from 'next/link'

function LinkButton({ anchor }: { anchor: string }) {
  return <Link href={anchor}>Click</Link>;
}

export default LinkButton;
