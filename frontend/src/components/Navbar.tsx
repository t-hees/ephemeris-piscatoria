import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import { fetchApi } from "../util/fetchApi";
import { useAuth } from "../util/AuthContext";
import { languages, useTranslation } from "../i18n/LanguageContext";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const {name, authClear} = useAuth();
  const {language, setLanguage, t} = useTranslation();
  const nextLanguage = languages[(languages.indexOf(language) + 1) % languages.length];
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const userLogout = () => {
    fetchApi("auth/logout", "POST",
      () => {authClear(); navigate("/login")},
      (error) => console.error(error),
      () => {});
  }

  const toNavButton: (label: string, href: string) => React.JSX.Element = (label, href) =>
    <button type="button" onClick={() => navigate(href)}>
      {label}
    </button>

  const HomeNavButton = toNavButton(t.navbar.home, "/");

  const LoginNavButton = toNavButton(t.navbar.login, "/login");

  const LogoutNavButton =
        <button type="button" onClick={userLogout}>
          {t.navbar.logout}
        </button>

  const LanguageChangeButton =
        <button type="button" title={t.navbar.switchLanguage} onClick={() => setLanguage(nextLanguage)}>
          {nextLanguage.toUpperCase()}
        </button>

  const OtherNavButtons = name &&
    <>
      {toNavButton(t.navbar.gallery, "/catches")}
      {toNavButton(name, "/user")}
    </>;

  const MobileDropdownButton =
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-aria-expanded={mobileMenuOpen ? "true" : "false"}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

  return (
    <div className="navbar-outer-container">
      <nav className="desktop-nav">
        {HomeNavButton}
        {name
          ? <> {OtherNavButtons} {LogoutNavButton} </>
          : <> {LoginNavButton} </>
        }
        {LanguageChangeButton}
      </nav>

      <nav className="mobile-nav">
        {MobileDropdownButton}
        {name ? <> {LogoutNavButton} </> : <> {LoginNavButton} </>}
        {LanguageChangeButton}
      </nav>
      <div className={`mobile-nav-dropdown ${mobileMenuOpen ? "expanded" : ""}`}>
        <div className="mobile-nav-dropdown-inner">
          {HomeNavButton}
          {OtherNavButtons}
        </div>
      </div>
    </div>
  )
}
