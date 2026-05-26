import Head from "next/head";
import { Typography } from "antd";
import s from './ErrorScreen.module.scss'

const ErrorScreen = () => {
  const {Text} = Typography

  return (
    <div className={s.container}>
      <Head>
        <title>Error</title>
      </Head>
      <div className={s.wrapper}>
        <Text className={s.label}>404</Text>
        <Text className={s.text}>Something is going wrong...</Text>
      </div>
    </div>
  )
}

export default ErrorScreen