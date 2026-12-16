import "./home.css";

/** Homepage group. The shared header and footer come from the root layout. */
export default function HomeLayout({ children }) {
  return (
    <>
      {children}
      <noscript>
        <style>{".rv,#steps{opacity:1!important;transform:none!important}"}</style>
      </noscript>
    </>
  );
}
