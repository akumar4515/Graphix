import { FaFileCsv, FaFileExcel, FaForward, FaMinus, FaPlug } from "react-icons/fa6";
import styles from "./index.module.css";
import {
  IoArrowForwardOutline,
  IoTrendingUp,
  IoCloudUploadOutline,
  IoBarChartOutline,
  IoBulbOutline,
  IoDocumentTextOutline,
} from "react-icons/io5";
import { SiGooglesheets, SiMysql, SiPostgresql } from "react-icons/si";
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

  const ImportSource = [
    {
      icon: FaFileExcel,
      name: "Excel",
      color: "#217346",
    },
    {
      icon: FaFileCsv,
      name: "CSV",
      color: "#16A34A",
    },
    {
      icon: SiGooglesheets,
      name: "Google Sheet",
      color: "#0F9D58",
    },
    {
      icon: SiMysql,
      name: "MySQL",
      color: "#4479A1",
    },
    {
      icon: SiPostgresql,
      name: "PostgreSQL",
      color: "#4169E1",
    },
    {
      icon: FaPlug,
      name: "API (REST)",
      color: "#64748B",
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
          <h1 className={styles.HeroSec1Head}>Turns Data into Clear Insights</h1>
          <p className={styles.sec1Text}>
            Import, visualize, analyze and interpret your data with powerful
            charts, AI insights, and easy reports
          </p>
          <button className={styles.sec1GetStart}>
            Get started
            <IoArrowForwardOutline className={styles.arrowIcon} />
          </button>
        </div>
        <div className={styles.heroSec2}>
          <img src="/home-hero-img.svg" alt="hero" className={styles.heroImg} />
        </div>
      </div>
      <section className={styles.heroBottom}>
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
      </section>
      <section className={styles.body}>
        <div className={styles.bodyHead}>
          <FaMinus color="cyan" />
          <p>Getting started easy</p>
        </div>
        <div className={styles.bodyMain}>
          <div className={styles.sec1}>
            <p className={styles.sec1Head}>Import. Visualize. Analyze</p>
            <p className={styles.sec1SubHead}>
              Bring your data from any source, create stunning visualizations,
              and uncover valuable insights
            </p>
            <div className={styles.importFrom}>
              <p className={styles.importFromHead}>Import from</p>
              <div className={styles.importSource}>
                {ImportSource.map((data, index) => {
                  const Icon = data.icon;

                  return (
                    <div className={styles.sourceItem} key={index}>
                      <Icon style={{ color: data.color, fontSize:"24px"}} />
                      <p>{data.name}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <button className={styles.startNow}>Start now <IoArrowForwardOutline/></button>
          </div>
          <div className={styles.sec2}>
            <div className={styles.item}>
              <h3>Import Your Data</h3>
              <p>upload or connect your data from multiple sources.</p>
            </div>
            <div className={styles.item}>
              <h3>Create Visualizations</h3>
              <p>Build interactive charts and dashboards.</p>
            </div>
            <div className={styles.item}>
              <h3>Share & Collaborate</h3>
              <p>Export reports or share with your team.</p>
            </div>
          </div>
          <div className={styles.sec3}>
            <img src="/main-sales-chart.svg"></img>
          </div>
        </div>
      </section>
    </main>
  );
}
