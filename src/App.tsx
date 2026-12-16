import { IonApp } from "@ionic/react";
import { lazy, Suspense, type ComponentType } from "react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route, Switch } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";

const WelcomePage = lazy(() => import("./pages").then((page) => ({ default: page.WelcomePage })));
const JoinPage = lazy(() => import("./pages").then((page) => ({ default: page.JoinPage })));
const LoginPage = lazy(() => import("./pages").then((page) => ({ default: page.LoginPage })));
const TermsPage = lazy(() => import("./pages").then((page) => ({ default: page.TermsPage })));
const DashboardPage = lazy(() => import("./pages").then((page) => ({ default: page.DashboardPage })));
const RequestPage = lazy(() => import("./pages").then((page) => ({ default: page.RequestPage })));
const MembershipPage = lazy(() => import("./pages").then((page) => ({ default: page.MembershipPage })));
const ProfilePage = lazy(() => import("./pages").then((page) => ({ default: page.ProfilePage })));
const AdminPage = lazy(() => import("./pages").then((page) => ({ default: page.AdminPage })));

function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="route-loading-mark">EP</span>
      <span>Loading Ekasi Panelbeaters</span>
    </div>
  );
}

function PrivateRoute({
  component: Component,
  ...rest
}: {
  component: ComponentType;
  path: string;
  exact?: boolean;
}) {
  const { user, loading } = useAuth();
  return (
    <Route
      {...rest}
      render={() => {
        if (loading) return <RouteLoading />;
        return user ? <Component /> : <Redirect to="/login" />;
      }}
    />
  );
}

function AppRoutes() {
  return (
    <IonReactRouter>
      <Suspense fallback={<RouteLoading />}>
        <Switch>
          <Route path="/" exact component={WelcomePage} />
          <Route path="/join" exact component={JoinPage} />
          <Route path="/login" exact component={LoginPage} />
          <Route path="/terms" exact component={TermsPage} />
          <PrivateRoute path="/app" exact component={DashboardPage} />
          <PrivateRoute path="/request" exact component={RequestPage} />
          <PrivateRoute path="/membership" exact component={MembershipPage} />
          <PrivateRoute path="/profile" exact component={ProfilePage} />
          <PrivateRoute path="/admin" exact component={AdminPage} />
          <Redirect to="/" />
        </Switch>
      </Suspense>
    </IonReactRouter>
  );
}

export default function App() {
  return (
    <IonApp>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </IonApp>
  );
}
