import { Send } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ensureI18n } from "@/i18n/react";
import type { Lang } from "@/i18n/config";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm({ lang }: { lang: Lang }) {
  ensureI18n(lang);
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpen(true);
  }

  return (
    <>
      <form className="grid gap-5" onSubmit={onSubmit}>
        <div className="grid gap-2">
          <Label htmlFor="name">{t("contact.name")}</Label>
          <Input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">{t("contact.email")}</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="message">{t("contact.message")}</Label>
          <Textarea id="message" name="message" required />
        </div>
        <Button type="submit" className="w-full md:w-fit">
          {t("contact.submit")}
          <Send aria-hidden="true" className="h-4 w-4" />
        </Button>
      </form>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("contact.modalTitle")}</DialogTitle>
            <DialogDescription>{t("contact.modalBody")}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
