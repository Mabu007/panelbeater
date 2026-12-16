import { useState, type ReactNode } from "react";
import { IonContent, IonFooter, IonPage } from "@ionic/react";
import { NavLink, Link } from "react-router-dom";
import { ArrowRight, CarFront, CreditCard, Home, LifeBuoy, Menu, UserRound, X } from "lucide-react";
import { useAuth } from "./auth";

const tabs = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/request", label: "Request", icon: LifeBuoy },
  { to: "/membership", label: "Membership", icon: CreditCard },
  { to: "/profile", label: "Profile", icon: UserRound }
];

const EKASI_LOGO = "https://res.cloudinary.com/dlguuk8lt/image/upload/v1797405022/logo-transparent_wdbwzf.png";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return <Link to="/" className={`brand-lockup ekasi-brand ${inverse ? "brand-inverse" : ""}`} aria-label="Ekasi Panel Beaters Services home"><img src={EKASI_LOGO} alt="Ekasi Panel Beaters Services" /></Link>;
}

export function MemberFrame({
  title,
  eyebrow,
  active = "home",
  children
}: {
  title: string;
  eyebrow: string;
  active?: string;
  children: ReactNode;
}) {
  const { user } = useAuth();
  const initials = (user?.displayName || user?.email || "P").slice(0, 1).toUpperCase();

  return (
    <IonPage>
      <IonContent fullscreen className="app-content">
        <div className="member-shell" data-active={active}>
          <header className="member-topbar">
            <Brand />
            <Link to="/profile" className="avatar-button" aria-label="Open profile">{initials}</Link>
          </header>
          <div className="client-preview-strip"><span className="pulse-dot" /> CLIENT PREVIEW <span className="preview-strip-divider">·</span> SAMPLE DATA <Link to="/">Public site</Link></div>
          <div className="page-heading">
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h1>{title}</h1>
            </div>
          </div>
          <main className="page-body">{children}</main>
          <div className="nav-clearance" />
        </div>
      </IonContent>
      <IonFooter className="app-footer">
        <nav className="bottom-nav" aria-label="Main navigation">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                exact={tab.exact}
                activeClassName="nav-active"
                className="nav-item"
              >
                <Icon size={18} strokeWidth={1.75} />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </IonFooter>
    </IonPage>
  );
}

export function PublicFrame({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <IonPage>
      <IonContent fullscreen className="public-content">
        <div className={`public-shell ekasi-public-shell ${compact ? "public-compact" : ""}`}>
          <header className="public-topbar ekasi-public-topbar">
            <Brand inverse />
            {!compact && <nav className="public-main-nav" aria-label="Main navigation"><a href="/#home">Home</a><a href="/#services">Services</a><a href="/#membership">Membership</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav>}
            <div className="public-topbar-actions"><a className="topbar-call" href="tel:+27612587564">061 258 7564</a><Link to="/login" className="topbar-login">Sign in <span>↗</span></Link>{!compact && <><a href="/#install-app" className="topbar-download">Get app <ArrowRight size={14} /></a><Link to="/join" className="topbar-join">Join now <ArrowRight size={14} /></Link></>}</div>
            {!compact && <button type="button" className="mobile-menu-toggle" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}</button>}
          </header>
          {!compact && <nav className={`mobile-nav-panel ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Mobile navigation">
            <a href="/#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="/#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="/#membership" onClick={() => setMobileMenuOpen(false)}>Membership</a>
            <a href="/#install-app" onClick={() => setMobileMenuOpen(false)}>Download app</a>
            <a href="/#about" onClick={() => setMobileMenuOpen(false)}>About Ekasi</a>
            <a href="/#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            <Link to="/join" onClick={() => setMobileMenuOpen(false)}>Become a member <ArrowRight size={15} /></Link>
          </nav>}
          {children}
          <footer className="public-footer ekasi-public-footer"><Brand /><span>© {new Date().getFullYear()} Ekasi Panel Beaters Services</span><a href="tel:+27612587564">061 258 7564</a></footer>
        </div>
      </IonContent>
    </IonPage>
  );
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  required = false,
  hint
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label className="field-wrap">
      <span className="field-label">{label}</span>
      <input
        className="text-field"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
      />
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="field-wrap">
      <span className="field-label">{label}</span>
      <select className="text-field select-field" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}

export function PrimaryButton({
  children,
  type = "button",
  disabled = false,
  onClick,
  loading = false,
  className = ""
}: {
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  loading?: boolean;
  className?: string;
}) {
  return (
    <button
      className={`primary-button ${className}`}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? <span className="button-spinner" /> : children}
    </button>
  );
}

export function AlertMessage({ children, tone = "error" }: { children: ReactNode; tone?: "error" | "info" | "success" }) {
  return <div className={`alert-message alert-${tone}`}>{children}</div>;
}

export function StatusPill({ status }: { status: string }) {
  const label = status.replaceAll("_", " ");
  return <span className={`status-pill status-${status}`}>{label}</span>;
}

export function LoadingScreen() {
  return (
    <IonPage>
      <IonContent className="loading-content">
        <div className="loading-state"><span className="brand-mark"><CarFront size={20} /></span><span className="button-spinner" /></div>
      </IonContent>
    </IonPage>
  );
}