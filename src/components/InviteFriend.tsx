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
import { cn } from "@/lib/utils";

type InviteFriendProps = {
  /** Override the shared title. Defaults to document.title. */
  title?: string;
  /** Override the shared message. Defaults to a friendly invitation. */
  message?: string;
  /** Visual style of the trigger. */
  variant?: "button" | "compact";
  /** Additional classes for the trigger wrapper. */
  className?: string;
};

const baseTrigger =
  "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  button: `${baseTrigger} h-12 px-6 text-base bg-foreground text-background hover:opacity-90`,
  compact: `${baseTrigger} h-10 w-10 p-0 border border-border text-foreground hover:bg-muted hover:text-foreground`,
};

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
  variant = "button",
  className,
}: InviteFriendProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [shareTitle, setShareTitle] = useState("");
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setShareUrl(window.location.href);
    setShareTitle(title ?? document.title);
    setCanShare("share" in navigator && typeof navigator.share === "function");
  }, [title]);

  const shareMessage = message ?? "Check this out from Tango Club Helsinki.";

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
      toast({ title: "Link copied", description: shareUrl });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Could not copy link",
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
        className="
      inline-flex items-center justify-center
      w-full sm:w-auto
      text-[1.6rem]
      font-medium
      px-8 md:px-12
      h-[56px]
      rounded-full
      border border-foreground
      text-foreground
      hover:bg-foreground
      hover:text-background
      transition-colors
    "
        aria-label="Invite a friend"
      >
        <Share2
          className="w-7 h-7 mr-3 transition-transform duration-200"
          aria-hidden="true"
        />

        {variant === "button" && <span>Invite a friend</span>}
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
            Share via device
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
          Email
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
          {copied ? "Link copied" : "Copy link"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
