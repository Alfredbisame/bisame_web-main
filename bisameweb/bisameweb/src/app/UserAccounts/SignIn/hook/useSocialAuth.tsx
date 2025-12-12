import { auth, googleProvider } from "@/firebase/firebaseConfig";
import axios from "axios";
import { signInWithPopup } from "firebase/auth";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import toast from "react-hot-toast";

const useSocialAuth = (router: AppRouterInstance) => {
  const signIn = async () => {
    try {
      // Get response from firebase
      const firebaseResponse = await signInWithPopup(auth, googleProvider);

      // User info
      const user = firebaseResponse.user;

      // Get Firebase ID Token from user
      const token = await user.getIdToken();

      console.log("Got token");

      // Trigger an API call by passing token
      const response = await axios.post("/api/auth/googleAuth", token);

      console.log(response.data?.data.token);

      if (response.data?.data.token && typeof window !== "undefined") {
        localStorage.setItem("authToken", response.data.data.token);
        localStorage.setItem("auth_token", response.data.data.token); // Also store with auth_token key for consistency
        toast.success("Login success");
        window.location.reload();
        router.refresh();
        router.push("/");
      }

      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return { signIn };
};

export default useSocialAuth;
