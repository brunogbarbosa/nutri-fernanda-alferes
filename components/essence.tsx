import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento com estratégia", detail: "Acompanhamento nutricional para emagrecer sem sofrimento: estratégia, alimentação equilibrada e um plano que faz sentido para a sua rotina.", Icon: LeafIcon },
  { title: "Grupos de emagrecimento", detail: "Programas em grupo conduzidos pela Fernanda, com orientação, troca e constância para sustentar o processo junto de outras pessoas.", Icon: MotionIcon },
  { title: "Clínica funcional e hábitos", detail: "Um olhar integral para o corpo e para os hábitos: reeducação alimentar, equilíbrio e o básico bem feito, sustentado no dia a dia.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Estratégia,<br />não <em>sofrimento.</em></h2>
          <p className={styles.note} data-reveal>Emagrecer não é sobre cortar tudo. É sobre entender o seu corpo, a sua rotina e construir hábitos que você consegue sustentar.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
