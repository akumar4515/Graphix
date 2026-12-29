import styles from "./index.module.css";
import {
  IoArrowForwardOutline,
  IoTrendingUp,
  IoCloudUploadOutline,
  IoBarChartOutline,
  IoBulbOutline,
  IoDocumentTextOutline,
} from "react-icons/io5";
export default function Home() {
  const heroBottom = [
    {
      head: "Import Data",
      subHead: "CSV, Excel, SQL",
      icon: IoCloudUploadOutline,
    },
    {
      head: "Visualize",
      subHead: "Interactive charts",
      icon: IoBarChartOutline,
    },
    {
      head: "Interpret",
      subHead: "AI-powered insights",
      icon: IoBulbOutline,
    },
    {
      head: "Export",
      subHead: "PDF, PNG, Excel",
      icon: IoDocumentTextOutline,
    },
  ];

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className={styles.heroSec1}>
          <h4 className={styles.sec1Catch}>
            Data visualization Platform{" "}
            <IoTrendingUp className={styles.trendIcon} />
          </h4>
          <h1 className={styles.sec1Head}>Turns Data into Clear Insights</h1>
          <p className={styles.sec1Text}>
            Import, visualize, analyze and interpret your data with powerful
            charts, AI insights, and easy reports
          </p>
          <button className={styles.sec1GetStart}>
            Get started Free{" "}
            <IoArrowForwardOutline className={styles.arrowIcon} />
          </button>
        </div>
        <div className={styles.heroSec2}>
          <img src="/hero.png" alt="hero" className={styles.heroImg} />
        </div>
      </div>
      <div className={styles.heroBottom}>
        {heroBottom.map((data, index) => {
          const Icon = data.icon;

          return (
            <div className={styles.heroBottomCont} key={index}>
              <div className={styles.heroBottomContImage}>
                <Icon />
              </div>

              <div className={styles.heroBottomContent}>
                <h3>{data.head}</h3>
                <p>{data.subHead}</p>
              </div>
            </div>
          );
        })}
      </div>
      
    </main>
  );
}
