

import * as React from 'react';
import styles from './SfDemo.module.scss';
import { ISfDemoProps } from './ISfDemoProps';
import AboutCompany from './pages/AboutCompany';
import EmployeeDirectory from './pages/EmployeeDirectory';



import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";




import {
  Home24Regular,
  Info24Regular,
  Calendar24Regular,
  People24Regular,
  Folder24Regular,
  Document24Regular,
  ClipboardTask24Regular,
  Settings24Regular
} from '@fluentui/react-icons';

interface IMenuItem {
  key: string;
  title: string;
  icon: JSX.Element;
  hasChildren: boolean;
}

const menuItems: IMenuItem[] = [
  { key: 'home', title: 'Home', icon: <Home24Regular />, hasChildren: false },
  { key: 'about', title: 'About the Company', icon: <Info24Regular />, hasChildren: true },
  { key: 'info', title: 'Information', icon: <Document24Regular />, hasChildren: true },
  { key: 'events', title: 'Events & Calendar', icon: <Calendar24Regular />, hasChildren: true },
  { key: 'people', title: 'People', icon: <People24Regular />, hasChildren: true },
  { key: 'media', title: 'Media Center', icon: <Folder24Regular />, hasChildren: true },
  { key: 'policies', title: 'Policies & Knowledge', icon: <Document24Regular />, hasChildren: true },
  { key: 'surveys', title: 'Surveys & Feedback', icon: <ClipboardTask24Regular />, hasChildren: true },
  { key: 'admin', title: 'Administration', icon: <Settings24Regular />, hasChildren: false }
];


const SfDemo: React.FC<ISfDemoProps> = (props) => {

  const { sp } = props; 
  /* SPA STATE */
  const [activeMenu, setActiveMenu] = React.useState<string>('home');
const [isFeedbackOpen, setIsFeedbackOpen] = React.useState(false);

const [updates, setUpdates] = React.useState<any[]>([]);
const [loading, setLoading] = React.useState(true);

React.useEffect(() => {
    sp.web.lists
      .getByTitle("Announcements")
      .items
      .select("Id", "Title", "Description", "Category", "PublishDate")
      .orderBy("PublishDate", false)
      .top(3)()
      .then((data) => {
        setUpdates(data);
        setLoading(false);
      });
  }, []);


  /* Content Switcher */
  const renderContent = () => {
    switch (activeMenu) {
     case 'home':
  return (
    <div className={styles.mainContent}>
      <div className={styles.contentInner}>

        {/* Announcement Bar */}
        <div className={styles.announcementBar}>
          📢 Q4 All-Hands Meeting: Vision 2025 – Leadership shares our roadmap
        </div>

        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div>
            <h2>Good morning, {props.userDisplayName}</h2>
          </div>
          <button className={styles.customizeBtn}>Customize</button>
        </div>

        {/* HERO SECTION */}
        <div className={styles.hero}>
          <div className={styles.heroOverlay}>
            <h3>Delivering Quality Food Solutions Across New Zealand</h3>
            <p>
              From sourcing to delivery, we ensure freshness,
              consistency, and reliability for professional kitchens.
            </p>
            <button className={styles.primaryBtn}>Explore Products</button>
          </div>
        </div>

        {/* UPDATES SECTION */}
        {loading && <div>Loading...</div>}

        {!loading && updates.map((item, index) => (
          <React.Fragment key={item.Id}>
            <div className={styles.updateItem}>
              <div
                className={`${styles.updateIcon} ${
                  item.Category === "announcement"
                    ? styles.blue
                    : styles.orange
                }`}
              >
                🔔
              </div>

              <div className={styles.updateContent}>
                <h4>{item.Title}</h4>
                <p>{item.Description}</p>

                <div className={styles.updateMeta}>
                  <span
                    className={`${styles.badgeSmall} ${
                      item.Category === "announcement"
                        ? styles.announcement
                        : styles.notice
                    }`}
                  >
                    {item.Category}
                  </span>

                  <span className={styles.date}>
                    {new Date(item.PublishDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {index < updates.length - 1 && (
              <div className={styles.divider}></div>
            )}
          </React.Fragment>
        ))}

        {/* QUICK ACCESS */}
        <div className={styles.quickAccess}>
          {[
            'Announcements',
            'Events',
            'Holidays',
            'Policies',
            'Directory',
            'Gallery',
            'Surveys',
            'FAQ'
          ].map(item => (
            <div key={item} className={styles.quickCard}>
              <div className={styles.iconCircle}></div>
              <span>{item}</span>
            </div>
          ))}
        </div>

         {/* ADDITIONAL SECTION */}

<div className={styles.extraSection}>

  {/* ROW 1 */}
  <div className={styles.extraRow}>

    {/* Active Surveys */}
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Active Surveys</h3>
        <span>View all →</span>
      </div>

      <div className={styles.surveyItem}>
        <div>
          <strong>Office Facility Feedback</strong>
          <p>Help us improve your workspace.</p>
        </div>
        <button className={styles.smallBtn}>Take Survey</button>
      </div>

      <div className={styles.surveyItem}>
        <div>
          <strong>Workplace Wellness Survey 2025</strong>
          <p>Share your wellness needs</p>
        </div>
        <button className={styles.smallBtn}>Take Survey</button>
      </div>
    </div>

    {/* Latest Highlights */}
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Latest Highlights</h3>
        <span>View all →</span>
      </div>

      {[
        "Best Quality Supplier – Jan 2025",
        "On-Time Delivery Excellence",
        "Customer Satisfaction Milestone"
      ].map((item, i) => (
        <div key={i} className={styles.highlightItem}>
          <div className={styles.avatar}></div>
          <span>{item}</span>
          <div className={styles.trophy}>🏆</div>
        </div>
      ))}
    </div>

    {/* Featured Video */}
    <div className={styles.card}>
      <h3>Featured Video</h3>
      <div className={styles.videoThumb}>
        <div className={styles.playBtn}>▶</div>
      </div>
      <strong>Inside Our Food Supply Chain</strong>
      <p>
        A behind-the-scenes look at how we source, store,
        and deliver fresh food.
      </p>
    </div>

  </div>

  {/* ROW 2 */}
  <div className={styles.extraRow}>

    {/* Key Contacts */}
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Key Contacts</h3>
        <span>View all →</span>
      </div>

      {["HR Department", "IT Support", "Facilities"].map((item, i) => (
        <div key={i} className={styles.contactItem}>
          <div className={styles.avatar}></div>
          <div>
            <strong>{item}</strong>
            <p>Department Info</p>
          </div>
        </div>
      ))}
    </div>

    {/* Photo Gallery */}
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Photo Gallery</h3>
        <span>View all →</span>
      </div>

      <div className={styles.galleryGrid}>
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className={styles.galleryItem}></div>
        ))}
      </div>
    </div>

    {/* Employee Spotlight */}
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Employee Spotlight</h3>
        <span>View all →</span>
      </div>

      {["Maya Rodriguez", "Lisa Thompson", "James Wilson"].map((name, i) => (
        <div key={i} className={styles.spotlightItem}>
          <div className={styles.avatar}></div>
          <div>
            <strong>{name}</strong>
            <p>Job Title</p>
          </div>
          <button className={styles.smallBtn}>View Profile</button>
        </div>
      ))}
    </div>

  </div>

</div>


        {/* DASHBOARD SECTION */}
        <div className={styles.dashboardWrapper}>

          <div className={styles.topRow}>

            {/* Resources */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>Resources</h3>
                <span>View all →</span>
              </div>
              {[
                "Employee Handbook",
                "Information Security Policy",
                "Remote Work Policy"
              ].map((item, i) => (
                <div key={i} className={styles.listItem}>
                  <div className={styles.iconBox}></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>Quick Links</h3>
                <span>View all →</span>
              </div>
              {[
                "HR Portal",
                "Expense Reports",
                "Learning Hub",
                "Benefits Portal",
                "Company Wiki",
                "IT Support"
              ].map((item, i) => (
                <div key={i} className={styles.listItem}>
                  <div className={styles.iconBox}></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>FAQ</h3>
                <span>View all →</span>
              </div>

              <div className={styles.faqItem}>
                <strong>How do I reset my password?</strong>
                <p>Visit the IT portal and click "Forgot Password".</p>
              </div>

              <div className={styles.faqItem}>
                <strong>Where can I find company policies?</strong>
                <p>All policies are available in the Resources section.</p>
              </div>

              <div className={styles.faqItem}>
                <strong>When do we receive Q1 bonuses?</strong>
                <p>Q1 bonuses are distributed in April.</p>
              </div>
            </div>

          </div>

          <div className={styles.bottomRow}>

            {/* Feedback */}
            <div className={styles.card}>
              <h3>Feedback</h3>
              <p>Your feedback matters!</p>
              <p>
                It helps improve the work environment and strengthen our
                company culture.
              </p>
              <div className={styles.buttonRow}>
                <button className={styles.lightBtn}>Submit Feedback</button>
                <button className={styles.darkBtn}>Share Your Thoughts</button>
              </div>
            </div>

            {/* Team Collaboration */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>Team Collaboration</h3>
                <span>View all</span>
              </div>

              <div className={styles.project}>
                <h4>Website Redesign</h4>
                <p>Complete overhaul of the corporate website with modern UI/UX</p>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: "65%" }}></div>
                </div>
                <div className={styles.projectFooter}>
                  <span>65%</span>
                  <span>Due: Feb 28</span>
                </div>
              </div>

              <div className={styles.project}>
                <h4>Mobile App Launch</h4>
                <p>Employee mobile app for HR services and announcements</p>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: "40%" }}></div>
                </div>
                <div className={styles.projectFooter}>
                  <span>40%</span>
                  <span>Due: Mar 15</span>
                </div>
              </div>

            </div>

            {/* Weather */}
            <div className={styles.card}>
              <div className={styles.weatherHeader}>
                <h3>Weather</h3>
                <span>San Francisco, CA</span>
              </div>
              <div className={styles.weatherMain}>
                <div className={styles.weatherIcon}></div>
                <h1>68°F</h1>
              </div>
              <p>Partly Cloudy</p>
              <p>Hi 72° | Low 58° | Humidity 65%</p>
            </div>

          </div>
        </div>

      </div>
    </div>
    )

      case 'about':
  return <AboutCompany sp={sp} />;


      case 'people':
  return <EmployeeDirectory sp={props.sp} />;


      case 'events':
        return <h2>📅 Events & Calendar</h2>;

      case 'media':
        return <h2>🖼 Media Center</h2>;

      case 'policies':
        return <h2>📄 Policies & Knowledge</h2>;

      case 'admin':
        return <h2>⚙️ Administration</h2>;

      default:
        return <h2>Section Coming Soon</h2>;
    }
  };

  return (
    <div className={styles.appShell}>

      {/* HEADER */}
      <header className={styles.headerBar}>
        <div className={styles.headerLeft}>
          <span className={styles.hamburger}>☰</span>
          <div className={styles.headerLogo}>
            <span className={styles.logoBox}>W</span>
            <span className={styles.logoText}>WorkNest</span>
          </div>
        </div>

        <div className={styles.headerCenter}>
          <input className={styles.searchBox} placeholder="Search" />
        </div>

        <div className={styles.headerRight}>
          <div className={styles.iconBtn}>🔔<span className={styles.badge}>3</span></div>
          <div className={styles.iconBtn}>▦</div>
          <div className={styles.iconBtn}>🌙</div>
          <div className={styles.avatar}>
            {props.userDisplayName?.charAt(0)}
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className={styles.layout}>

        {/* SIDEBAR */}
        <aside className={styles.sideNav}>
          <nav className={styles.menu}>
            {menuItems.map(item => (
              <div
                key={item.key}
                className={`${styles.menuItem} ${
                  activeMenu === item.key ? styles.active : ''
                }`}
                onClick={() => setActiveMenu(item.key)}
              >
                <div className={styles.menuLeft}>
                  <span className={styles.menuIcon}>{item.icon}</span>
                  <span className={styles.menuText}>{item.title}</span>
                </div>

                {item.hasChildren && (
                  <span className={styles.chevron}>›</span>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* CONTENT */}
        <main className={styles.content}>
          {renderContent()}
        </main>

      </div>
      {isFeedbackOpen && (
  <div className={styles.modalOverlay}>
    <div className={styles.modalContainer}>

      {/* HEADER */}
      <div className={styles.modalHeader}>
        <div>
          <h2>Feedback & Suggestions</h2>
          <p>Your voice matters – share your thoughts with us</p>
        </div>
        <button
          className={styles.closeBtn}
          onClick={() => setIsFeedbackOpen(false)}
        >
          ✕
        </button>
      </div>

      {/* TABS */}
      <div className={styles.modalTabs}>
        <span className={styles.activeTab}>💡 Suggestion</span>
        <span>⚠ Issue</span>
        <span>❓ Question</span>
        <span>♡ Appreciation</span>
      </div>

      {/* BODY */}
      <div className={styles.modalBody}>
        <h3>Submit Your Feedback</h3>
        <p>Share your ideas for improvement</p>

        <label>Subject</label>
        <input
          className={styles.inputField}
          placeholder="Brief summary of your feedback"
        />

        <label>Message</label>
        <textarea
          className={styles.textArea}
          placeholder="Please provide details..."
        />

        <button className={styles.submitBtn}>
          ✈ Submit Feedback
        </button>
      </div>

    </div>
  </div>
)}

    </div>
    

  );
};

export default SfDemo;
