import { useAuth, AuthProvider } from "./context/auth-context";
import { Page } from "./Page";

function App() {
  return (
    <AuthProvider>
      <Page />
    </AuthProvider>
  );
}

export default App;
