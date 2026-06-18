import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { PublicLayout } from "@/components/layout/PublicLayout";

export default function ContactPage() {
  return (
    <PublicLayout activeLink="تماس با ما">
      <main>
        <nav className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4 text-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary">
            خانه
          </Link>
          <span className="mx-2">›</span>
          <span className="text-on-surface">تماس با ما</span>
        </nav>

        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-12">
          <ContactHero />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}
