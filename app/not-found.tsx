import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

export const metadata: Metadata = { title: "העמוד לא נמצא" };

// Site-wide 404: any address that does not exist, in the client-site frame (DESIGN §1.12).
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-4 py-8 sm:px-10 sm:py-12">
        <Panel variant="large" className="w-full max-w-[560px] px-6 py-12 text-center">
          <p className="text-display font-semibold text-brand-500" aria-hidden="true">404</p>
          <h1 className="mt-2 text-h2 font-medium">העמוד לא נמצא</h1>
          <p className="mt-3 text-body text-slate-text">ייתכן שהכתובת שגויה, או שהעמוד הוסר.</p>
          <Button asChild className="mt-6">
            <Link href="/">
              <Icon name="home" />
              חזרה לעמוד הראשי
            </Link>
          </Button>
        </Panel>
      </main>
      <SiteFooter />
    </>
  );
}
