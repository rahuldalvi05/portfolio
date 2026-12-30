import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../portfolioData';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ routes, homePath }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    function handleKeyDown(event) {
        if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
        }
    }

    return (
        <header className="site-header" onKeyDown={handleKeyDown}>
            <div className="container header-inner">
                <Link to={homePath} className="brand" onClick={() => setMenuOpen(false)}>
                    <span aria-hidden="true">{profile.initials}</span> {profile.name}
                </Link>
                <div className="header-controls">
                    <ThemeToggle />
                    <button
                        ref={menuButton}
                        className="mobile-menu-toggle"
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="main-navigation"
                        onClick={() => setMenuOpen(open => !open)}
                    >
                        <span className="menu-glyph" aria-hidden="true"><i /><i /></span>
                        Menu
                    </button>
                    <nav id="main-navigation" aria-label="Main navigation" data-open={menuOpen}>
                        {routes.map(({ path, label }) => (
                            <NavLink key={path} to={path} end onClick={() => setMenuOpen(false)}>
                                {label}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
}
