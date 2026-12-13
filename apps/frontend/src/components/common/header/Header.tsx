import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Show, SignInButton, SignOutButton, useUser } from "@clerk/react";
import { useUsername } from "../../../hooks/useUsername";
import { MAX_USERNAME_LENGTH } from "../../../services/usernameService";
import "./Header.css";
import { Link, useLocation } from "react-router-dom";

function Header() {
    const { user } = useUser();
    const { pathname } = useLocation();
    const isAccountPage = pathname === "/account";

    const { username, loading, error, saveUsername, clearError } = useUsername();
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const showForm = !loading && (!username || editing);

    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    const startEditing = () => {
        setDraft(username);
        setEditing(true);
    };

    const cancelEditing = () => {
        setEditing(false);
        clearError();
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const saved = await saveUsername(draft);
        if (saved) {
            setEditing(false);
            setDraft("");
        }
    };

    return (
        <header className="parent-header">
            {/* This is the style sheet for the header font, will implement in CSS after routes are working */}
            <link rel="preconnect" href="https://rsms.me/"/>
            <link rel="stylesheet" href="https://rsms.me/inter/inter.css"/>

            <h1>Booksearch</h1>

            <div className="header-right">
                <div className="user-greeting">
                    {showForm ? (
                        <form onSubmit={handleSubmit} className="username-form">
                            <label htmlFor="username-input" className="visually-hidden">
                                Username
                            </label>
                            <input
                                id="username-input"
                                value={draft}
                                onChange={(e) => {
                                    setDraft(e.target.value);
                                    if (error) clearError();
                                }}
                                placeholder="Enter your username"
                                maxLength={MAX_USERNAME_LENGTH}
                                autoComplete="off"
                                autoFocus={editing}
                            />
                            <button type="submit" disabled={!draft.trim()}>
                                Save
                            </button>
                            {editing && (
                                <button type="button" onClick={cancelEditing}>
                                    Cancel
                                </button>
                            )}
                            {error && (
                                <p id="username-error" role="alert" className="username-error">
                                    {error}
                                </p>
                            )}
                        </form>
                    ) : (
                        !loading && (
                            <p className="username-hello">
                                Hello, <strong>{username}</strong>{" "}
                                <button type="button" className="username-edit" onClick={startEditing}>
                                    Change
                                </button>
                            </p>
                        )
                    )}

                    <div className="header-auth">
                        <Show when="signed-out">
                            <SignInButton mode="modal">
                                <button type="button" className="header-signin-btn">
                                    Login
                                </button>
                            </SignInButton>
                        </Show>
                        <Show when="signed-in">
                            <div className="header-account-menu" ref={menuRef}>
                                <button
                                    type="button"
                                    className="header-avatar-link"
                                    aria-expanded={menuOpen}
                                    aria-haspopup="menu"
                                    title="Account options"
                                    onClick={() => setMenuOpen((prev) => !prev)}
                                >
                                    <img
                                        src={user?.imageUrl}
                                        alt={user?.fullName || "Account"}
                                        className="header-avatar-img"
                                    />
                                </button>

                                {menuOpen && (
                                    <div className="header-logout-popover" role="menu">
                                        {!isAccountPage && (
                                            <Link
                                                to="/account"
                                                className="header-popover-link"
                                                role="menuitem"
                                                onClick={() => setMenuOpen(false)}
                                            >
                                                Account
                                            </Link>
                                        )}
                                        <SignOutButton>
                                            <button
                                                type="button"
                                                className="header-popover-logout"
                                                role="menuitem"
                                                onClick={() => setMenuOpen(false)}
                                            >
                                                Logout
                                            </button>
                                        </SignOutButton>
                                    </div>
                                )}
                            </div>
                        </Show>
                    </div>
                </div>

                <nav className="page-list">
                    <ul>
                        <li className="books-header">
                            <Link to="/books">BOOKS</Link>
                        </li>
                        <li className="news-header">
                            <Link to="/news">NEWS</Link>
                        </li>
                        <li className="social-header">
                            <Link to="/social">SOCIAL</Link>
                        </li>
                        <li className="profile-header">
                            <Link to="/profile">PROFILE</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;