import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useHistory } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  Check,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Headphones,
  LifeBuoy,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
  RotateCcw
} from "lucide-react";
import {
  MemberFrame,
  PublicFrame,
  Field,
  SelectField,
  PrimaryButton,
  AlertMessage,
  StatusPill
} from "./components";
import { membershipPrice, companyPhone, companyEmail } from "./firebase";
import { useAuth, type DemoProfile } from "./auth";

const monthlyPrice = membershipPrice ? Number(membershipPrice) : null;

function formatMoney(value: number | string | null | undefined) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) return "Price to be confirmed";
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0
  }).format(Number(value));
}

function dateLabel(value: Date) {
  return new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(value);
}

function Animated({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function WelcomePage() {
  return (
    <PublicFrame>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="pulse-dot" /> VEHICLE SUPPORT MEMBERSHIP</div>
          <h1>Good to go.<br /><span>When life gets in the way.</span></h1>
          <p className="hero-description">
            From roadside trouble to accident recovery and bodywork support, get a direct line to the vehicle services you may need.
          </p>
          <div className="hero-actions">
            <Link to="/join" className="primary-button hero-cta">Explore membership <ArrowUpRight size={18} /></Link>
            <a href="#how-it-works" className="text-link">How it works <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-proof">
            <div className="proof-icon"><ShieldCheck size={18} /></div>
            <span>Support for the moments you didn't plan for.</span>
          </div>
          <Link to="/app" className="demo-entry-link"><SparkleIcon /> Explore the interactive member app <ArrowRight size={14} /></Link>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-glow" />
          <div className="hero-road"><div className="road-line" /><div className="road-line road-line-two" /></div>
          <div className="hero-car">
            <div className="car-roof" /><div className="car-body" /><div className="car-window" /><div className="car-light" />
            <div className="car-wheel wheel-left" /><div className="car-wheel wheel-right" />
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon"><Truck size={16} /></span><span><b>Towing support</b><small>When you need a hand</small></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-icon chip-icon-lime"><Wrench size={16} /></span><span><b>Vehicle care</b><small>One place to get started</small></span></div>
          <div className="hero-visual-label">YOUR NEXT JOURNEY, BACK ON TRACK.</div>
        </div>
      </section>

      <section className="trust-strip">
        <span>MORE THAN A MEMBERSHIP</span>
        <div><ShieldCheck size={17} /> Roadside help</div>
        <div><CarFront size={17} /> Vehicle care</div>
        <div><Headphones size={17} /> Human support</div>
      </section>

      <section className="public-section" id="how-it-works">
        <div className="section-intro">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>One membership.<br /><span>More peace of mind.</span></h2>
          <p>Get set up before you need us. When something happens, your member app is ready to help you take the next step.</p>
        </div>
        <div className="steps-grid">
          {[
            ["01", "Become a member", "Create your profile and register your vehicle."],
            ["02", "Keep your membership active", "Your monthly subscription keeps your member access up to date."],
            ["03", "Request assistance", "Tell the team what happened and share your location."]
          ].map(([number, title, description], index) => (
            <Animated delay={index * 0.08} key={number}>
              <article className="step-card">
                <span className="step-number">{number}</span><div className="step-line" />
                <h3>{title}</h3><p>{description}</p>
              </article>
            </Animated>
          ))}
        </div>
      </section>

      <section className="services-section">
        <div className="section-intro section-intro-light">
          <p className="eyebrow">MEMBER SERVICES</p>
          <h2>Help for the<br /><span>road ahead.</span></h2>
          <p>Choose the kind of support you need. Actual availability and eligibility will be defined in the membership agreement.</p>
        </div>
        <div className="service-cards">
          <article className="service-card service-card-featured">
            <div className="service-card-icon"><Truck size={22} /></div><span className="service-index">01 / ROADSIDE</span>
            <h3>Towing & recovery</h3><p>Request help when your vehicle cannot continue its journey.</p><ArrowUpRight size={19} className="service-arrow" />
          </article>
          <article className="service-card">
            <div className="service-card-icon"><Wrench size={22} /></div><span className="service-index">02 / REPAIRS</span>
            <h3>Panelbeating</h3><p>Get connected to bodywork assessment and repair support.</p><ArrowUpRight size={19} className="service-arrow" />
          </article>
          <article className="service-card">
            <div className="service-card-icon"><LifeBuoy size={22} /></div><span className="service-index">03 / ASSISTANCE</span>
            <h3>Accident support</h3><p>Start a support request and let the team understand what happened.</p><ArrowUpRight size={19} className="service-arrow" />
          </article>
        </div>
      </section>

      <section className="membership-callout">
        <div>
          <p className="eyebrow">GET READY BEFORE YOU NEED US</p>
          <h2>Your vehicle deserves<br /><span>a support system.</span></h2>
          <p>Join, add your vehicle and keep your support close at hand.</p>
        </div>
        <div className="membership-callout-action">
          <div className="price-preview"><span>Monthly membership</span><strong>{formatMoney(monthlyPrice)}<small>{monthlyPrice ? " / month" : ""}</small></strong></div>
          <Link to="/join" className="primary-button">Become a member <ArrowUpRight size={18} /></Link>
          <small>Preview only. Subscription checkout will be connected after approval.</small>
        </div>
      </section>
      <div className="public-legal-note">Service availability, limits, waiting periods, excesses and exclusions will be defined in the company's approved membership agreement. This preview does not offer actual services or insurance.</div>
    </PublicFrame>
  );
}

function SparkleIcon() {
  return <span className="demo-sparkle">✦</span>;
}

export function JoinPage() {
  const history = useHistory();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!accepted) {
      setError("Please confirm that you have reviewed the draft membership terms.");
      return;
    }
    setSuccess(true);
  }

  return (
    <PublicFrame compact>
      <div className="auth-layout join-layout">
        <div className="auth-intro">
          <p className="eyebrow">MEMBERSHIP ENROLMENT PREVIEW</p>
          <h1>Let's get you<br /><span>road-ready.</span></h1>
          <p>See how a customer would join, add their vehicle and prepare to activate a monthly membership.</p>
          <div className="join-includes">
            <div><Check size={17} /> Personal member dashboard</div>
            <div><Check size={17} /> Simple service requests</div>
            <div><Check size={17} /> Membership overview</div>
          </div>
          <div className="join-price-card">
            <div><span>Monthly membership</span><strong>{formatMoney(monthlyPrice)}<small>{monthlyPrice ? " / month" : ""}</small></strong></div>
            <span className="price-note">Price to be confirmed</span>
          </div>
          <div className="preview-side-note"><ShieldCheck size={17} /> No account or payment is created in this client preview.</div>
        </div>
        <div className="auth-card join-card">
          <div className="auth-card-top"><span className="eyebrow">01 — YOUR DETAILS</span><span className="secure-label"><ShieldCheck size={14} /> PREVIEW MODE</span></div>
          <h2>Create your profile</h2>
          <p className="auth-subtitle">A few details to demonstrate the enrolment experience.</p>
          {success ? (
            <div className="demo-success-panel">
              <span><CheckCircle2 size={25} /></span>
              <h3>Enrolment preview complete.</h3>
              <p>No account, subscription or payment was created. This is a demonstration of the planned customer journey.</p>
              <PrimaryButton onClick={() => history.push("/app")}>Explore member dashboard <ArrowRight size={17} /></PrimaryButton>
              <button className="demo-reset-link" onClick={() => setSuccess(false)}>Back to details</button>
            </div>
          ) : (
            <form onSubmit={submit} className="form-stack">
              {error && <AlertMessage>{error}</AlertMessage>}
              <div className="form-grid">
                <Field label="First name" value={firstName} onChange={setFirstName} placeholder="First name" required />
                <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Last name" required />
              </div>
              <Field label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email" required />
              <Field label="Mobile number" value={phone} onChange={setPhone} placeholder="e.g. 082 123 4567" type="tel" required />
              <div className="form-divider"><span>YOUR VEHICLE</span></div>
              <div className="form-grid">
                <Field label="Make" value={vehicleMake} onChange={setVehicleMake} placeholder="Toyota" required />
                <Field label="Model" value={vehicleModel} onChange={setVehicleModel} placeholder="Corolla" required />
              </div>
              <Field label="Registration number" value={registration} onChange={setRegistration} placeholder="e.g. ABC 123 GP" required />
              <label className="check-row">
                <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
                <span>I have reviewed the <Link to="/terms">draft membership agreement</Link> and understand this is only a preview.</span>
              </label>
              <PrimaryButton type="submit" disabled={!accepted}>Preview membership journey <ArrowUpRight size={17} /></PrimaryButton>
              <div className="payment-trust"><ShieldCheck size={15} /> No card details are requested. Checkout is not connected.</div>
            </form>
          )}
          <p className="auth-switch">Already exploring? <Link to="/app">Open the member app</Link></p>
        </div>
      </div>
    </PublicFrame>
  );
}

export function LoginPage() {
  return (
    <PublicFrame compact>
      <div className="login-layout">
        <div className="auth-intro">
          <p className="eyebrow">MEMBER EXPERIENCE</p>
          <h1>Your vehicle<br /><span>support starts here.</span></h1>
          <p>For this client preview, the member area opens with sample data. Real sign-in will be connected after approval.</p>
          <div className="login-side-art"><div className="login-ring" /><CarFront size={104} strokeWidth={1.2} /></div>
        </div>
        <div className="auth-card login-card">
          <div className="auth-card-top"><span className="eyebrow">CLIENT PREVIEW ACCESS</span><span className="secure-label"><ShieldCheck size={14} /> DEMO</span></div>
          <h2>Welcome in.</h2>
          <p className="auth-subtitle">Explore the member experience using sample information.</p>
          <div className="demo-member-card">
            <span className="profile-avatar">A</span>
            <div><b>Alex Morgan</b><small>Sample member · Volkswagen Polo GTI</small></div>
            <BadgeCheck size={18} />
          </div>
          <PrimaryButton onClick={() => window.location.assign("/app")}>Enter demo member area <ArrowRight size={17} /></PrimaryButton>
          <p className="payment-trust"><ShieldCheck size={15} /> No authentication is performed in this preview.</p>
        </div>
      </div>
    </PublicFrame>
  );
}

export function DashboardPage() {
  const { profile, requests } = useAuth();
  return (
    <MemberFrame title="Your dashboard" eyebrow="GOOD TO SEE YOU">
      <Animated>
        <section className="dashboard-welcome">
          <div>
            <p className="welcome-overline">YOUR MEMBER SPACE</p>
            <h2>Welcome back,<br /><span>{profile.firstName}.</span></h2>
            <p>Your vehicle, membership details and assistance requests in one place.</p>
          </div>
          <div className="welcome-art"><div className="welcome-orbit" /><CarFront size={84} strokeWidth={1.1} /></div>
        </section>
      </Animated>
      <Animated delay={0.08}>
        <section className="membership-status-card membership-live demo-membership-card">
          <div className="status-card-head">
            <span className="status-kicker"><span className="pending-dot" /> MEMBERSHIP OVERVIEW</span>
            <StatusPill status="demo" />
          </div>
          <h3>Your plan at a glance.</h3>
          <p>Review your draft membership details and monthly amount.</p>
          <div className="status-card-meta"><span>Monthly amount</span><strong>{formatMoney(monthlyPrice)}</strong></div>
          <Link to="/membership" className="card-link">View membership <ArrowUpRight size={16} /></Link>
        </section>
      </Animated>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">QUICK ACCESS</p><h2>What do you need?</h2></div></div>
        <div className="quick-action-grid">
          <Link to="/request" className="quick-action quick-action-main"><span className="quick-action-icon"><Truck size={22} /></span><span><b>Request assistance</b><small>Roadside, recovery and more</small></span><ChevronRightIcon /></Link>
          <Link to="/membership" className="quick-action"><span className="quick-action-icon"><CreditCard size={21} /></span><span><b>Membership</b><small>Plan and monthly amount</small></span><ChevronRightIcon /></Link>
          <Link to="/profile" className="quick-action"><span className="quick-action-icon"><CarFront size={21} /></span><span><b>My vehicle</b><small>Vehicle and contact details</small></span><ChevronRightIcon /></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Service requests</h2></div><Link to="/request" className="small-text-link">New request <ArrowUpRight size={14} /></Link></div>
        {requests.length ? (
          <div className="activity-list">
            {requests.slice(0, 4).map((request) => (
              <div className="activity-row" key={request.id}>
                <span className="activity-icon"><Wrench size={18} /></span>
                <div className="activity-copy"><b>{request.serviceType}</b><small>{request.location}</small></div>
                <StatusPill status={request.status} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-activity"><span><CalendarDays size={20} /></span><div><b>No requests yet</b><p>Your submitted requests will appear here.</p></div></div>
        )}
      </section>
      <div className="preview-disclaimer"><CircleAlert size={14} /> Preview data only · Requests are not sent to a dispatcher.</div>
    </MemberFrame>
  );
}

function ChevronRightIcon() {
  return <ArrowRight size={17} />;
}

const serviceOptions = [
  { value: "Towing / vehicle recovery", label: "Towing / vehicle recovery" },
  { value: "Accident assistance", label: "Accident assistance" },
  { value: "Panelbeating assessment", label: "Panelbeating assessment" },
  { value: "Mechanical assistance", label: "Mechanical assistance" },
  { value: "Other vehicle support", label: "Other vehicle support" }
];

export function RequestPage() {
  const { profile, addRequest } = useAuth();
  const [serviceType, setServiceType] = useState(serviceOptions[0].value);
  const [phone, setPhone] = useState(profile.phone);
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function useMyLocation() {
    setLocation("Johannesburg, Gauteng (demo location)");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!location.trim()) {
      setError("Add your vehicle's location to continue.");
      return;
    }
    addRequest({
      serviceType,
      phone: phone.trim(),
      location: location.trim(),
      notes: notes.trim(),
      vehicle: profile.vehicle
    });
    setSuccess("Saved in this preview. No assistance has been dispatched.");
    setNotes("");
  }

  return (
    <MemberFrame title="Request assistance" eyebrow="ROADSIDE SUPPORT">
      <Animated>
        <section className="request-intro-card">
          <div className="request-intro-top">
            <span className="request-context">ASSISTANCE REQUEST</span>
            <span className="preview-mini-pill">PREVIEW</span>
          </div>
          <div className="request-intro-main">
            <div className="request-intro-icon"><LifeBuoy size={23} strokeWidth={1.7} /></div>
            <div>
              <h2>Need help on the road?</h2>
              <p>Tell us where you are and what support you need.</p>
            </div>
          </div>
          <a className="request-start-link" href="#request-form">Start request <ArrowDownRight size={15} /></a>
        </section>
      </Animated>

      <div className="request-preview-note"><CircleAlert size={14} /> Preview only · Your request stays in this demo session.</div>

      <form id="request-form" className="member-form request-form" onSubmit={submit}>
        {error && <AlertMessage>{error}</AlertMessage>}
        {success && <AlertMessage tone="success">{success}</AlertMessage>}

        <section className="request-section">
          <div className="request-section-heading">
            <span className="request-section-number">01</span>
            <div><b>Assistance needed</b><small>Choose the service that best fits.</small></div>
          </div>
          <SelectField label="Type of assistance" value={serviceType} onChange={setServiceType} options={serviceOptions} />
        </section>

        <section className="request-section">
          <div className="request-section-heading">
            <span className="request-section-number">02</span>
            <div><b>Vehicle and contact</b><small>We have filled in your saved details.</small></div>
          </div>
          <div className="vehicle-summary">
            <span className="vehicle-summary-icon"><CarFront size={20} strokeWidth={1.7} /></span>
            <div>
              <small>SELECTED VEHICLE</small>
              <b>{profile.vehicle.make} {profile.vehicle.model}</b>
              <span>{profile.vehicle.registration}</span>
            </div>
            <Link to="/profile" className="vehicle-edit-link">Change <ArrowRight size={14} /></Link>
          </div>
          <Field label="Contact number" value={phone} onChange={setPhone} type="tel" placeholder="Best number to reach you" required />
        </section>

        <section className="request-section request-section-last">
          <div className="request-section-heading">
            <span className="request-section-number">03</span>
            <div><b>Location and details</b><small>Help us understand where the vehicle is.</small></div>
          </div>
          <label className="field-wrap">
            <span className="field-label">Vehicle location <span className="required-label">Required</span></span>
            <textarea className="text-field textarea-field" rows={2} value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Street, suburb, landmark or area" required />
            <button type="button" className="location-link" onClick={useMyLocation}><MapPin size={14} /> Use demo location</button>
          </label>
          <label className="field-wrap">
            <span className="field-label">Additional details <span className="optional-label">Optional</span></span>
            <textarea className="text-field textarea-field" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Describe the issue or anything the team should know." />
          </label>
        </section>

        <div className="request-footnote"><ShieldCheck size={15} /> In the live service, the team would confirm availability and next steps.</div>
        <PrimaryButton type="submit">Save demo request <ArrowUpRight size={17} /></PrimaryButton>
      </form>
    </MemberFrame>
  );
}

export function MembershipPage() {
  return (
    <MemberFrame title="Your membership" eyebrow="MEMBERSHIP OVERVIEW">
      <Animated>
        <section className="membership-hero-card">
          <div className="membership-card-pattern" />
          <div className="membership-card-top"><span className="card-brand">PANELBEATER<span>+</span></span><span className="member-card-label">PREVIEW PASS</span></div>
          <div className="membership-card-center"><span>MEMBERSHIP EXPERIENCE</span><strong>YOUR SUPPORT, CONNECTED.</strong></div>
          <div className="membership-card-bottom"><div><small>MONTHLY MEMBERSHIP</small><b>{formatMoney(monthlyPrice)}</b></div><span className="card-chip"><ShieldCheck size={20} /></span></div>
        </section>
      </Animated>
      <AlertMessage tone="info">This is a visual membership preview. No subscription, card payment or membership activation is taking place.</AlertMessage>
      <section className="content-section membership-detail-section">
        <div className="section-heading-row"><div><p className="eyebrow">PLAN DETAILS</p><h2>Monthly membership</h2></div><StatusPill status="demo" /></div>
        <div className="detail-list panel-card">
          <div><span>Monthly amount</span><strong>{formatMoney(monthlyPrice)}</strong></div>
          <div><span>Billing frequency</span><strong>Monthly</strong></div>
          <div><span>Payment method</span><strong>To be configured</strong></div>
          <div><span>Membership activation</span><strong>After client approval</strong></div>
        </div>
      </section>
      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">MEMBER SERVICES</p><h2>Support at a glance</h2></div></div>
        <div className="benefit-list">
          <div><span><Truck size={19} /></span><div><b>Towing & vehicle recovery</b><small>Inclusions and distance limits to be confirmed.</small></div><CheckCircle2 size={18} /></div>
          <div><span><Wrench size={19} /></span><div><b>Panelbeating support</b><small>Assessment and repair benefits to be confirmed.</small></div><CheckCircle2 size={18} /></div>
          <div><span><LifeBuoy size={19} /></span><div><b>Accident assistance</b><small>Eligibility and process to be confirmed.</small></div><CheckCircle2 size={18} /></div>
        </div>
        <div className="terms-note"><ShieldCheck size={17} /> Actual service inclusions, call-out limits, waiting periods, exclusions and customer contributions will be published in the approved membership agreement.</div>
      </section>
      <section className="content-section">
        <div className="support-card">
          <div><p className="eyebrow">NEED A HAND?</p><h3>Talk to the team.</h3><p>Support contact details will be connected for the live launch.</p></div>
          <div className="support-actions">
            {companyPhone && <a href={`tel:${companyPhone}`}><Headphones size={16} /> Call support</a>}
            {companyEmail && <a href={`mailto:${companyEmail}`}><ArrowUpRight size={16} /> Email support</a>}
            {!companyPhone && !companyEmail && <span className="support-placeholder">Company support contact to be added</span>}
          </div>
        </div>
      </section>
    </MemberFrame>
  );
}

export function ProfilePage() {
  const { profile, updateProfile, resetDemo } = useAuth();
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [phone, setPhone] = useState(profile.phone);
  const [make, setMake] = useState(profile.vehicle.make);
  const [model, setModel] = useState(profile.vehicle.model);
  const [registration, setRegistration] = useState(profile.vehicle.registration);
  const [success, setSuccess] = useState("");

  function save(event: FormEvent) {
    event.preventDefault();
    const updated: DemoProfile = {
      ...profile,
      firstName,
      lastName,
      phone,
      vehicle: { make, model, registration: registration.toUpperCase() }
    };
    updateProfile(updated);
    setSuccess("Sample profile updated for this preview session. Changes are not saved to a real account.");
  }

  return (
    <MemberFrame title="Your profile" eyebrow="ACCOUNT & VEHICLE">
      <Animated>
        <div className="profile-identity panel-card">
          <div className="profile-avatar">{firstName.slice(0, 1).toUpperCase()}</div>
          <div><h2>{firstName} {lastName}</h2><p>{profile.email}</p><span className="profile-verified"><BadgeCheck size={14} /> Sample member profile</span></div>
        </div>
      </Animated>
      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">PERSONAL DETAILS</p><h2>Keep it current.</h2></div></div>
        <form className="member-form panel-card" onSubmit={save}>
          {success && <AlertMessage tone="success">{success}</AlertMessage>}
          <div className="form-grid">
            <Field label="First name" value={firstName} onChange={setFirstName} placeholder="First name" required />
            <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Last name" required />
          </div>
          <Field label="Mobile number" value={phone} onChange={setPhone} placeholder="Your contact number" type="tel" required />
          <div className="form-divider"><span>REGISTERED VEHICLE</span></div>
          <div className="form-grid">
            <Field label="Make" value={make} onChange={setMake} placeholder="Toyota" required />
            <Field label="Model" value={model} onChange={setModel} placeholder="Corolla" required />
          </div>
          <Field label="Registration number" value={registration} onChange={setRegistration} placeholder="ABC 123 GP" required />
          <PrimaryButton type="submit">Update preview profile <Check size={17} /></PrimaryButton>
        </form>
      </section>
      <section className="content-section">
        <div className="support-card preview-tools">
          <div><p className="eyebrow">COMPANY PREVIEW</p><h3>Explore the team workspace.</h3><p>See how incoming member requests could be reviewed by the operations team.</p></div>
          <Link to="/admin" className="preview-tool-link">Open team inbox <ArrowUpRight size={16} /></Link>
        </div>
        <button className="logout-button" onClick={resetDemo}><RotateCcw size={17} /> Reset sample data</button>
        <Link to="/" className="demo-reset-link">Return to public landing page</Link>
      </section>
    </MemberFrame>
  );
}

export function AdminPage() {
  const { requests, updateRequest } = useAuth();
  return (
    <MemberFrame title="Service inbox" eyebrow="STAFF OPERATIONS · PREVIEW">
      <div className="admin-summary"><span><LifeBuoy size={19} /></span><div><b>{requests.length} sample requests</b><small>Explore the proposed operations workflow.</small></div></div>
      <AlertMessage tone="info">Staff inbox preview only. Status changes remain in this browser session and no customers or contractors are contacted.</AlertMessage>
      <div className="admin-request-list">
        {requests.map((request) => (
          <article className="admin-request-card" key={request.id}>
            <div className="admin-request-top"><span className="eyebrow">{request.serviceType}</span><StatusPill status={request.status} /></div>
            <h3>{request.vehicle.make} {request.vehicle.model}</h3>
            <p>{request.vehicle.registration} · {request.phone}</p>
            <div className="admin-request-detail"><MapPin size={15} /> {request.location}</div>
            {request.notes && <p className="admin-notes">{request.notes}</p>}
            <div className="admin-request-actions">
              <span>{dateLabel(request.createdAt)}</span>
              <select value={request.status} onChange={(event) => updateRequest(request.id, event.target.value)} aria-label="Update sample request status">
                <option value="new">New</option>
                <option value="reviewing">Reviewing</option>
                <option value="contacted">Member contacted</option>
                <option value="dispatched">Dispatched</option>
                <option value="completed">Completed</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </article>
        ))}
      </div>
      <Link to="/app" className="text-link">Back to member dashboard <ArrowRight size={16} /></Link>
    </MemberFrame>
  );
}

export function TermsPage() {
  return (
    <PublicFrame compact>
      <section className="public-section terms-page">
        <p className="eyebrow">MEMBERSHIP AGREEMENT</p>
        <h2>Clear terms.<br /><span>Confident membership.</span></h2>
        <AlertMessage tone="info">Draft preview only. The company must approve and publish its actual membership agreement before subscriptions are enabled.</AlertMessage>
        <div className="terms-draft-card">
          <h3>Details to confirm before launch</h3>
          <ul>
            <li>Exact towing, recovery, accident and panelbeating services included.</li>
            <li>Vehicle eligibility and approved service areas.</li>
            <li>Maximum call-outs, distance limits, annual caps and customer excess.</li>
            <li>Waiting periods, pre-existing damage rules and exclusions.</li>
            <li>Subscription, failed-payment, cancellation, refund and complaint processes.</li>
            <li>Customer information and vehicle/location data handling.</li>
          </ul>
          <p>No unlimited towing, repairs, guaranteed dispatch or insurance benefits are promised in this preview.</p>
        </div>
        <Link to="/join" className="primary-button">Back to membership enrolment <ArrowRight size={17} /></Link>
      </section>
    </PublicFrame>
  );
}
