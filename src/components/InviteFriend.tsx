import { useState, useEffect } from "react";
import {
  Share2,
  Link,
  Check,
  MessageCircle,
  Facebook,
  Send,
  Mail,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "react-router-dom";
import { localeOf, type Locale } from "@/config/i18nRoutes";
import { cn } from "@/lib/utils";

type InviteFriendProps = {
  /** Override the shared title. Defaults to document.title. */
  title?: string;
  /** Override the shared message. Defaults to a friendly invitation. */
  message?: string;
  /** Page to share. Defaults to the page the visitor is on. */
  url?: string;
  /** Text on the button. Defaults to "Invite a friend". */
  label?: string;
  /** Visual style of the trigger: outline button or a small round icon. */
  variant?: "button" | "compact";
  /** Additional classes for the trigger wrapper. */
  className?: string;
};

/**
 * Textos del botón, por idioma. El idioma sale de la ruta, igual que en
 * BookingModal: una página /fi/... muestra el finés sin tener que pasar props.
 * Los nombres de las apps (WhatsApp, Telegram, Facebook) no se traducen.
 */
const COPY: Record<
  Locale,
  {
    invite: string;
    shareVia: string;
    email: string;
    copyLink: string;
    copied: string;
    copyFailed: string;
    message: string;
  }
> = {
  en: {
    invite: "Invite a friend",
    shareVia: "Share via device",
    email: "Email",
    copyLink: "Copy link",
    copied: "Link copied",
    copyFailed: "Could not copy link",
    message: "Check this out from Tango Club Helsinki.",
  },
  fi: {
    invite: "Kutsu kaveri",
    shareVia: "Jaa laitteella",
    email: "Sähköposti",
    copyLink: "Kopioi linkki",
    copied: "Linkki kopioitu",
    copyFailed: "Linkin kopiointi ei onnistunut",
    message: "Katso tämä Tango Club Helsinki -sivustolta.",
  },
};

const baseTrigger =
  "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const buttonTrigger = `${baseTrigger} gap-3 w-full sm:w-auto text-[1.6rem] px-8 md:px-10 h-[56px] border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors`;
const compactTrigger = `${baseTrigger} h-11 w-11 p-0 border border-border text-foreground hover:bg-foreground hover:text-background transition-colors`;

function encode(text: string) {
  return encodeURIComponent(text);
}

function buildShareLinks(url: string, title: string, message: string) {
  const fullText = `${title}\n${message}\n${url}`;
  return {
    whatsapp: `https://wa.me/?text=${encode(fullText)}`,
    telegram: `https://t.me/share/url?url=${encode(url)}&text=${encode(`${title}\n${message}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encode(url)}&quote=${encode(`${title} — ${message}`)}`,
    messenger: `https://www.facebook.com/dialog/send?link=${encode(url)}&redirect_uri=${encode(url)}&app_id=`,
    email: `mailto:?subject=${encode(title)}&body=${encode(fullText)}`,
  };
}

export default function InviteFriend({
  title,
  message,
  url,
  label,
  variant = "button",
  className,
}: InviteFriendProps) {
  const { pathname } = useLocation();
  const t = COPY[localeOf(pathname)];
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [shareTitle, setShareTitle] = useState("");
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setShareUrl(url ?? window.location.href);
    setShareTitle(title ?? document.title);
    setCanShare("share" in navigator && typeof navigator.share === "function");
  }, [title, url]);

  const shareMessage = message ?? t.message;

  const links = buildShareLinks(shareUrl, shareTitle, shareMessage);

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: shareTitle,
        text: shareMessage,
        url: shareUrl,
      });
    } catch {
      // User cancelled or share failed — do nothing.
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({ title: t.copied, description: shareUrl });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: t.copyFailed,
        variant: "destructive",
      });
    }
  };

  const open = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          variant === "compact" ? compactTrigger : buttonTrigger,
          className,
        )}
        aria-label={label ?? t.invite}
        title={variant === "compact" ? (label ?? t.invite) : undefined}
      >
        <Share2
          className={variant === "compact" ? "w-5 h-5" : "w-6 h-6"}
          aria-hidden="true"
        />
        {variant === "button" && <span>{label ?? t.invite}</span>}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-64 p-2 rounded-2xl border border-border bg-popover text-popover-foreground shadow-lg"
      >
        {canShare && (
          <DropdownMenuItem
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-base cursor-pointer hover:bg-muted transition-colors"
            onSelect={handleNativeShare}
          >
            <Share2 className="w-5 h-5 text-primary" aria-hidden="true" />
            {t.shareVia}
          </DropdownMenuItem>
        )}

        <DropdownMenuItem
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-base cursor-pointer hover:bg-muted transition-colors"
          onSelect={() => open(links.whatsapp)}
        >
          <MessageCircle
            className="w-5 h-5 text-green-600 dark:text-green-400"
            aria-hidden="true"
          />
          WhatsApp
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-base cursor-pointer hover:bg-muted transition-colors"
          onSelect={() => open(links.telegram)}
        >
          <Send
            className="w-5 h-5 text-sky-500 dark:text-sky-400"
            aria-hidden="true"
          />
          Telegram
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-base cursor-pointer hover:bg-muted transition-colors"
          onSelect={() => open(links.facebook)}
        >
          <Facebook
            className="w-5 h-5 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          Facebook
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-base cursor-pointer hover:bg-muted transition-colors"
          onSelect={() => open(links.email)}
        >
          <Mail className="w-5 h-5 text-destructive" aria-hidden="true" />
          {t.email}
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-base cursor-pointer hover:bg-muted transition-colors"
          onSelect={handleCopy}
        >
          {copied ? (
            <Check
              className="w-5 h-5 text-green-600 dark:text-green-400"
              aria-hidden="true"
            />
          ) : (
            <Link className="w-5 h-5 text-primary" aria-hidden="true" />
          )}
          {copied ? t.copied : t.copyLink}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
