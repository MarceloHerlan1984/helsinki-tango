import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const inputCls =
  "w-full text-[1.6rem] leading-[2.2rem] h-[52px] px-4 bg-white dark:bg-background border border-[#d7d7db] dark:border-border rounded-lg focus:outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--primary)/0.2)] transition-all placeholder:text-muted-foreground";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [inviteCode, setInviteCode] = useState("");
  const [claiming, setClaiming] = useState(false);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Admin — LI Space";
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setSessionEmail(session?.user.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const check = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return;
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.session.user.id);
      if (roles?.some((r) => r.role === "admin")) navigate("/admin");
    };
    if (sessionEmail) check();
  }, [sessionEmail, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setLoading(false);
      if (error) return toast({ title: "Sign-in failed", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin/login` },
      });
      setLoading(false);
      if (error) return toast({ title: "Sign-up failed", description: error.message, variant: "destructive" });
      toast({
        title: "Account created",
        description: "You're signed in. Enter your invite code below to claim admin access.",
      });
    }
  };

  const onClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setClaiming(true);
    const { data, error } = await supabase.functions.invoke("claim-admin", {
      body: { code: inviteCode },
    });
    setClaiming(false);
    if (error || (data as { error?: string })?.error) {
      return toast({
        title: "Could not grant admin",
        description: (data as { error?: string })?.error ?? error?.message ?? "Unknown error",
        variant: "destructive",
      });
    }
    toast({ title: "Admin access granted", description: "Redirecting to dashboard…" });
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO title="Admin Login" description="Administration login for Tango Club Helsinki." path="/admin/login" noIndex />
      <Header />
      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[48rem] text-left">
          <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">Admin</p>
          <h1 className="text-[3.6rem] md:text-[4.6rem] font-semibold leading-[1.15] mb-10">
            {sessionEmail ? "Claim admin access" : mode === "signin" ? "Sign in" : "Create admin account"}
          </h1>

          {!sessionEmail && (
            <>
              <form onSubmit={onSubmit} className="space-y-4">
                <input className={inputCls} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input className={inputCls} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full text-[1.6rem] font-medium h-[52px] px-8 bg-foreground text-background rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
                >
                  {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
                </button>
              </form>
              <button
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="text-[1.4rem] text-muted-foreground underline mt-6"
              >
                {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </>
          )}

          {sessionEmail && (
            <>
              <p className="text-[1.5rem] text-muted-foreground mb-6">
                Signed in as <span className="text-foreground">{sessionEmail}</span>. Enter your invite code to grant this account admin access.
              </p>
              <form onSubmit={onClaim} className="space-y-4">
                <input
                  className={inputCls}
                  type="text"
                  placeholder="Invite code"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  disabled={claiming}
                  className="w-full text-[1.6rem] font-medium h-[52px] px-8 bg-foreground text-background rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
                >
                  {claiming ? "Granting…" : "Claim admin access"}
                </button>
              </form>
              <button
                onClick={async () => {
                  await supabase.auth.signOut();
                  setSessionEmail(null);
                }}
                className="text-[1.4rem] text-muted-foreground underline mt-6"
              >
                Sign out
              </button>
            </>
          )}

          <p className="text-[1.3rem] text-muted-foreground mt-8 leading-relaxed">
            The invite code is stored as a backend secret (<code>ADMIN_INVITE_CODE</code>). Share it only with people you want to grant admin rights.
          </p>
        </div>
      </Section>
      <Footer />
    </div>
  );
};

export default AdminLogin;
