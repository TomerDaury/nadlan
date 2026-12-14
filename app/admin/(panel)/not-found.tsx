import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

// Admin 404: a property or request that no longer exists, inside the admin frame (DESIGN §1.12).
export default function AdminNotFound() {
  return (
    <Panel variant="large" className="mx-auto max-w-[560px] px-6 py-12 text-center">
      <h1 className="text-h2 font-medium">הפריט לא נמצא</h1>
      <p className="mt-3 text-body text-slate-text">ייתכן שהוא נמחק, או שהכתובת שגויה.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild size="sm">
          <Link href="/admin/properties">לניהול נכסים</Link>
        </Button>
        <Button asChild variant="secondary" size="sm">
          <Link href="/admin/requests">לפניות</Link>
        </Button>
      </div>
    </Panel>
  );
}
