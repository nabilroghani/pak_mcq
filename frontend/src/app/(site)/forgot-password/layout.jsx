/** Account/admin screens stay out of search results but still pass link signals. */
export const metadata = {
  title: "Forgot Password",
  robots: { index: false, follow: true },
};

export default function Layout({ children }) {
  return children;
}
