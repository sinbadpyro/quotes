import { Header } from "@/components/header";
import { Button } from "@workspace/ui/components/button";
import Link from "next/link";
 
export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">This is a Quotes App</h1>
        <Link href="/test">
          <Button size="sm">Show Quotes</Button>
        </Link>
      </div>
    </div>
  );
}
