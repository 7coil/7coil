import modules from "./SiteFooter.module.scss";

const SiteFooter = () => {
  return (
    <div className={modules.footer}>
      <hr className={modules.rule} />
      <p>© 2015 - 2026 Leondro Lio</p>
      <p>
        This website is compatible with a 800x600 resolution in Internet
        Explorer 6
      </p>
    </div>
  );
};

export { SiteFooter };
