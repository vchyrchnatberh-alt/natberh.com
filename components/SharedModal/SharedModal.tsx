import { ConfigProvider, Modal } from "antd";
import { FC, ReactNode } from "react";
import s from "./SharedModal.module.scss";

interface Props {
  open: boolean;
  handleCancel: VoidFunction;
  children: ReactNode;
  title: string;
  width: number;
}

const SharedModal: FC<Props> = ({
  open,
  handleCancel,
  children,
  title,
  width,
}) => {
  return (
    <>
      <Modal
        width={width}
        footer={null}
        className={s.modal}
        open={open}
        onCancel={handleCancel}
        centered
        maskStyle={{backgroundColor: "rgba(3, 60, 46, 0.82)", backdropFilter: "blur(5px)"}} 
      >
        <div className={s.head}>
          <h2 className={s.title}>{title}</h2>
        </div>
        <div className={s.containerForm}>{children}</div>
      </Modal>
    </>
  );
};
export default SharedModal;
