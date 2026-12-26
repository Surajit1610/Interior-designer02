import Link from "next/link";
import { Card, CardContent, CardHeader } from "../../../components/ui/card";

export default function AccessLayout({ children }: { children: React.ReactNode }) {
  return <main className="admin-access">
    <Card className="w-full max-w-md">
      <CardHeader><Link href="/" className="w-fit text-sm font-bold tracking-widest">AAVEN LIVING</Link></CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  </main>;
}
