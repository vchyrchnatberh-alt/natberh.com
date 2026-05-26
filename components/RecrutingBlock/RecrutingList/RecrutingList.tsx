import Image from "next/image";
import {
  useDeleteRecruiterMutation,
  useGetRecruitersQuery,
} from "redux/api/recruting";
import s from "./RecrutingList.module.scss";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import Link from "next/link";
import {
  LinkedinOutlined,
  FacebookOutlined,
  InstagramOutlined,
} from "@ant-design/icons";
import { FC, useState } from "react";
import { selectCredentials } from "redux/features/authSlice";
import { useAppSelector } from "hooks/reduxHooks";
import { IRecruting } from "redux/api/recruting/recruting.types";

interface Event {
  data: IRecruting[];
  onEditRecruting: (id: number) => void;
}

const RecrutingList: FC<Event> = ({ data, onEditRecruting }) => {
  const [deleteRecruting] = useDeleteRecruiterMutation();

  const { isLogged } = useAppSelector(selectCredentials);

  return (
    <ul className={s.cardsList}>
      {data?.map((item) => (
        <li key={item?._id} className={s.card}>
          <div className={s.blockPhoto}>
            <div className={s.wrappenPhoto}>
              <Image
                className={s.image}
                // unoptimized
                // loader={({ src }) => src}
                // src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/${item.photo}`}
                src={item.photo}
                width={200}
                height={263}
                alt="photo"
              />
            </div>
            {/* {isLogged && (
              <div className={s.blockIcons}>
                <DeleteOutlined
                  onClick={() => deleteRecruting(item?._id)}
                  className={s.iconDelete}
                />
                <EditOutlined onClick={() => onEditRecruting(item?._id)} />
              </div>
            )} */}
          </div>
          <div className={s.blockInfo}>
            <h2 className={s.title}>{item?.name}</h2>
            <p className={s.text}>
              Phone:
              <a href={`tel:${item?.phoneNumber}`}>
                <span className={s.span}>{item?.phoneNumber}</span>
              </a>
            </p>
            <p className={s.text}>
              E-mail:
              <a href={`mailto:${item?.email}`}>
                <span className={s.span}>{item?.email}</span>
              </a>
            </p>
            <p className={s.text}>
              Telegram:
              <a
                target="_blank"
                rel="noreferrer"
                href={`https://t.me/${item?.telegram?.substring(1)}`}
              >
                <span className={s.span}>{item?.telegram}</span>
              </a>
            </p>
            <Link
              href={item.linkedin}
              target="_blank"
              rel="noreferrer"
              className={s.icon}
            >
              <LinkedinOutlined rev={null}/>
            </Link>

            {/* <ul className={s.blockSocialNetworks}>
              <li className={s.socialNetworks}>
                <Link href={item.linkedin}>
                  <LinkedinOutlined />
                </Link>
              </li>
              <li className={s.socialNetworks}>
                <Link href="/">
                  <FacebookOutlined />
                </Link>
              </li>
              <li className={s.socialNetworks}>
                <Link href="/">
                  <InstagramOutlined className={s.icon} />
                </Link>
              </li>
            </ul> */}
          </div>
        </li>
      ))}
    </ul>
  );
};
export default RecrutingList;
