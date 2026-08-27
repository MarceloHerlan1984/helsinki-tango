import { useState, ReactNode } from "react";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const CLUB_EMAIL = "tangoclubhelsinki@gmail.com";

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(40).optional(),
  dates: z.string().trim().max(200).optional(),
  message: z.string().trim().max(1000).optional(),
});

const inputCls =
  "w-full text-[1.6rem] leading-[2.2rem] h-[52px] px-4 bg-white dark:bg-background border border-[#d7d7db] dark:border-border rounded-lg focus:outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.2)] transition-all placeholder:text-muted-foreground";

interface Props {
  trigger: ReactNode;
}

const RentStudioDialog = ({ trigger }: Props) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dates: "",
    message: "",
  });
  const [website, setWebsite] = useState(""); // honeypot

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website) {
      toast({
        title: "Request sent",
        description: "We'll get back to you shortly.",
      });
      setOpen(false);
      return;
    }
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Check the form",
        description: parsed.error.errors[0]?.message ?? "Invalid input",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    const { name, email, phone, dates, message } = parsed.data;
    // El sitio no tiene backend: el pedido se envía por mail al club con los
    // datos ya cargados en el cuerpo del mensaje.
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      dates ? `Preferred dates: ${dates}` : null,
      message ? `\nMessage:\n${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${CLUB_EMAIL}?subject=${encodeURIComponent(
      "Studio booking request",
    )}&body=${encodeURIComponent(body)}`;
    setSubmitting(false);
    toast({
      title: "Almost there",
      description: "We opened an email with your details — just hit send.",
    });
    setForm({ name: "", email: "", phone: "", dates: "", message: "" });
    setWebsite("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-[56rem]">
        <DialogHeader>
          <DialogTitle className="text-[2.6rem] font-semibold leading-tight">
            Request a Booking
          </DialogTitle>
          <DialogDescription className="text-[1.5rem] leading-relaxed">
            Tell us what you're looking for and we'll get back to you as soon as
            possible with availability and pricing.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4 mt-2">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-10000px",
              width: 1,
              height: 1,
              opacity: 0,
            }}
          />
          <input
            className={inputCls}
            placeholder="Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className={inputCls}
            type="email"
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            className={inputCls}
            placeholder="Phone (optional)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            className={inputCls}
            placeholder="Preferred dates / times"
            value={form.dates}
            onChange={(e) => setForm({ ...form, dates: e.target.value })}
          />
          <textarea
            className={`${inputCls} h-auto py-3`}
            rows={4}
            placeholder="What are you interested in?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full text-[1.6rem] font-medium h-[52px] px-8 bg-foreground text-background rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
          >
            {submitting ? "Sending…" : "Send request"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RentStudioDialog;
