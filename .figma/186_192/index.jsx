import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame25}>
      <div className={styles.frame17}>
        <p className={styles.suscrBeteParaMsInfor}>
          Suscríbete para más información&nbsp;
        </p>
        <div className={styles.frame15}>
          <div className={styles.frame16}>
            <p className={styles.email}>Email*</p>
          </div>
          <div className={styles.frame14}>
            <div className={styles.frame12} />
            <div className={styles.frame13}>
              <p className={styles.suscribirse}>Suscribirse</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.frame28}>
        <p className={styles.suscrBeteParaMsInfor}>
          Información&nbsp;&nbsp;de contacto
        </p>
        <div className={styles.frame26}>
          <div className={styles.frame21}>
            <img
              src="../image/mqfn93fm-yhfkyjc.svg"
              className={styles.tablerIconPhoneCall}
            />
            <p className={styles.a573113949939}>+57 311 394 9939</p>
          </div>
          <div className={styles.frame20}>
            <img
              src="../image/mqfn93fm-x4lss70.svg"
              className={styles.tablerIconPhoneCall}
            />
            <p className={styles.a573113949939}>info@nubalab.co</p>
          </div>
        </div>
      </div>
      <div className={styles.frame27}>
        <p className={styles.suscrBeteParaMsInfor}>Ubicación y oficina</p>
        <div className={styles.frame20}>
          <img
            src="../image/mqfn93fm-gpclsnu.svg"
            className={styles.tablerIconPhoneCall}
          />
          <p className={styles.a573113949939}>Cra 52#82-263 BAQ-COL</p>
        </div>
      </div>
      <div className={styles.frame22}>
        <p className={styles.redesSociales}>Redes sociales</p>
        <div className={styles.frame18}>
          <img
            src="../image/mqfn93fm-m2iutas.svg"
            className={styles.tablerIconBrandLinke}
          />
          <img
            src="../image/mqfn93fm-lbi6igp.svg"
            className={styles.tablerIconBrandInsta}
          />
          <img
            src="../image/mqfn93fm-g4hqzcb.svg"
            className={styles.tablerIconBrandLinke}
          />
        </div>
      </div>
    </div>
  );
}

export default Component;
