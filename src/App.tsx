import { IonApp } from "@ionic/react";
import type { ComponentType } from "react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route, Switch } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";
import { LoadingScreen } from "./components";
import {
  AdminPage,
  DashboardPage,
  JoinPage,
  LoginPage,
  MembershipPage,
  ProfilePage,
  RequestPage,
  TermsPage,
  WelcomePage
} from "./pages";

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
        if (loading) return <LoadingScreen />;
        return user ? <Component /> : <Redirect to="/login" />;
      }}
    />
  );
}

function AppRoutes() {
  return (
    <IonReactRouter>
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
