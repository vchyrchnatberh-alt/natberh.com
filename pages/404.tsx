import { useEffect } from "react";
import { useRouter } from "next/router";
import { NextPage } from "next";
import ErrorScreen from "screens/404Screen";


const Error:NextPage = () => {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.push('/');
    }, 3000);
  }, [router]);

  return <ErrorScreen/>
};

export default Error;