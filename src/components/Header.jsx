"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  signInWithGoogle,
  signOut,
  onIdTokenChanged,
} from "@/src/lib/firebase/auth.js";
import { addFakeVenuesAndReviews } from "@/src/lib/firebase/firestore.js";
import { setCookie, deleteCookie } from "cookies-next";

function useUserSession(initialUser) {
  useEffect(() => {
    return onIdTokenChanged(async (user) => {
      if (user) {
        const idToken = await user.getIdToken();
        await setCookie("__session", idToken);
      } else {
        await deleteCookie("__session");
      }
      if (initialUser?.uid === user?.uid) {
        return;
      }
      window.location.reload();
    });
  }, [initialUser]);

  return initialUser;
}

export default function Header({ initialUser }) {
  const user = useUserSession(initialUser);
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const handleSignOut = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    signOut();
  };

  const handleSignIn = (event) => {
    event.preventDefault();
    signInWithGoogle();
  };

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="page-container site-header__inner">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Link href="/" className="logo">
          <img src="/venuesoundboard.svg" alt="" />
          <span>VenueSoundboard</span>
        </Link>

        {user ? (
          <div className="profile" ref={menuRef}>
            <button
              ref={buttonRef}
              type="button"
              className="profile-trigger"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <img
                className="profileImage"
                src={user.photoURL || "/profile.svg"}
                alt=""
              />
              <span className="profile-name">{user.displayName}</span>
              <i className="fa-solid fa-chevron-down" aria-hidden="true" />
              <span className="visually-hidden">
                Account menu for {user.displayName || user.email}
              </span>
            </button>

            {menuOpen ? (
              <ul className="profile-menu" id={menuId} role="menu">
                <li role="none" className="profile-menu__label">
                  {user.displayName}
                </li>
                <li role="none">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(event) => {
                      event.preventDefault();
                      setMenuOpen(false);
                      addFakeVenuesAndReviews();
                    }}
                  >
                    Add sample venues
                  </button>
                </li>
                <li role="none">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOut}
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            ) : null}
          </div>
        ) : (
          <div className="profile">
            <button
              type="button"
              className="btn btn--secondary sign-in-btn"
              onClick={handleSignIn}
            >
              <img src="/profile.svg" alt="" />
              Sign in with Google
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
