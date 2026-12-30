export default function PageLayout({ title, className = '', children }) {
    return (
        <div className={`container interior ${className}`.trim()}>
            <h1>{title}</h1>
            {children}
        </div>
    );
}
