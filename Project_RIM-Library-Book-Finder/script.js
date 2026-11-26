/* RIM Library Book Finder – demonstration prototype (sample data only) */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Data ---------- */
const CATS = {
  'Economics': {sec:'Economics and Management', floor:'Ground Floor', icon:'graph-up-arrow'},
  'Management': {sec:'Economics and Management', floor:'Ground Floor', icon:'diagram-3'},
  'Accounting': {sec:'Accounting', floor:'Ground Floor', icon:'calculator'},
  'Finance': {sec:'Finance and Banking', floor:'Ground Floor', icon:'bank'},
  'Business Studies': {sec:'Business Studies', floor:'Ground Floor', icon:'briefcase'},
  'Marketing': {sec:'Marketing', floor:'First Floor', icon:'megaphone'},
  'Public Administration': {sec:'Public Administration', floor:'First Floor', icon:'building'},
  'Human Resource Management': {sec:'Human Resources', floor:'First Floor', icon:'people'},
  'Research Methodology': {sec:'Research Methodology', floor:'First Floor', icon:'clipboard-data'},
  'Information Technology': {sec:'Information Technology', floor:'First Floor', icon:'laptop'}
};
const RAW = [
 ['Principles of Economics','N. Gregory Mankiw','9781305585126','Cengage Learning',2018,'8th','Economics','Textbook',6,4,'E-04','330.1','Introduces supply and demand, market efficiency, and the economy as a whole with clear examples.'],
 ['Microeconomics','Paul Krugman, Robin Wells','9781319105990','Worth Publishers',2020,'5th','Economics','Textbook',4,1,'E-05','338.5','Covers consumer choice, firms, market structures and welfare for first and second year students.'],
 ['Macroeconomics','Olivier Blanchard','9780134897899','Pearson',2017,'7th','Economics','Textbook',3,0,'E-06','339','Explains growth, unemployment, inflation and fiscal and monetary policy.'],
 ['Management','Stephen Robbins, Mary Coulter','9780134527604','Pearson',2017,'14th','Management','Textbook',8,5,'M-02','658','A broad introduction to planning, organising, leading and controlling in organisations.'],
 ['The Practice of Management','Peter F. Drucker','9780060878979','Harper Business',2006,'Reissue','Management','Textbook',3,2,'M-03','658.4','A classic work on managers, objectives and the role of leadership.'],
 ['Financial Accounting','Jerry Weygandt, Paul Kimmel, Donald Kieso','9781119491651','Wiley',2018,'11th','Accounting','Textbook',6,3,'A-01','657','Teaches the accounting cycle, financial statements and analysis step by step.'],
 ['Cost Accounting','Charles Horngren, Srikant Datar','9780134475585','Pearson',2017,'16th','Accounting','Textbook',4,1,'A-03','657.42','Costing systems, budgeting and decision making for managers.'],
 ['Principles of Corporate Finance','Richard Brealey, Stewart Myers','9781260013900','McGraw-Hill',2019,'13th','Finance','Textbook',5,2,'F-02','658.15','Valuation, risk, capital budgeting and financing decisions.'],
 ['Fundamentals of Financial Management','Eugene Brigham, Joel Houston','9781337395250','Cengage Learning',2019,'15th','Finance','Textbook',3,0,'F-04','658.15','Core financial management concepts with worked problems.'],
 ['Marketing Management','Philip Kotler, Kevin Keller','9780134236940','Pearson',2015,'15th','Marketing','Textbook',7,4,'MK-01','658.8','Marketing strategy, customer value, branding and communication.'],
 ['Principles of Marketing','Philip Kotler, Gary Armstrong','9780134492513','Pearson',2017,'17th','Marketing','Textbook',5,1,'MK-02','658.8','A student-friendly guide to understanding customers and markets.'],
 ['Public Administration: Concepts and Cases','Richard Stillman','9781285734767','Cengage Learning',2013,'10th','Public Administration','Textbook',3,2,'P-01','351','Theory and case studies on how public organisations work.'],
 ['The New Public Service','Janet Denhardt, Robert Denhardt','9780765620750','Routledge',2015,'4th','Public Administration','Textbook',2,0,'P-02','352.3','Argues for serving citizens rather than steering the public sector like a business.'],
 ['Human Resource Management','Gary Dessler','9780134235455','Pearson',2017,'15th','Human Resource Management','Textbook',6,4,'H-01','658.3','Recruitment, training, performance appraisal, pay and employee relations.'],
 ['Handbook of Human Resource Management Practice','Michael Armstrong','9780749473143','Kogan Page',2014,'13th','Human Resource Management','Reference Book',4,0,'H-03','658.3','Reference handbook on HR policy and practice. Library use only.'],
 ['Research Methods for Business Students','Mark Saunders, Philip Lewis, Adrian Thornhill','9781292208787','Pearson',2019,'8th','Research Methodology','Textbook',5,3,'R-02','001.42','Guides students through designing, conducting and writing up research.'],
 ['Business Research Methods','Donald Cooper, Pamela Schindler','9781260575736','McGraw-Hill',2018,'13th','Research Methodology','Textbook',3,1,'R-04','001.42','Sampling, surveys, data analysis and reporting for business research.'],
 ['Management Information Systems','Kenneth Laudon, Jane Laudon','9780134639710','Pearson',2018,'15th','Information Technology','Textbook',4,2,'I-02','658.4038','How information technology supports business operations and decisions.'],
 ['Business Essentials','Ronald Ebert, Ricky Griffin','9780134728391','Pearson',2018,'12th','Business Studies','Textbook',4,3,'B-01','650','Overview of business functions, ethics, entrepreneurship and global trade.'],
 ['Contemporary Business','Louis Boone, David Kurtz','9781119497721','Wiley',2018,'17th','Business Studies','Textbook',3,3,'B-03','650','Current business practice presented with real-world examples.']
,
 ['Intermediate Microeconomics','Hal R. Varian','9780000000001','Academic Press',2016,'2nd','Economics','Textbook',4,2,'E-03','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['Intermediate Macroeconomics','Olivier Blanchard','9780000000002','Academic Press',2017,'3rd','Economics','Textbook',4,2,'E-04','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['Development Economics','Debraj Ray','9780000000003','Academic Press',2018,'4th','Economics','Textbook',4,2,'E-05','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['International Economics','Paul Krugman and Maurice Obstfeld','9780000000004','Academic Press',2019,'5th','Economics','Textbook',4,2,'E-06','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['Public Finance','Harvey Rosen and Ted Gayer','9780000000005','Academic Press',2020,'2nd','Economics','Textbook',4,2,'E-07','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['Economics','Paul Samuelson and William Nordhaus','9780000000006','Academic Press',2021,'3rd','Economics','Textbook',4,2,'E-08','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['Environmental Economics','Barry Field and Martha Field','9780000000007','Academic Press',2022,'4th','Economics','Textbook',4,2,'E-09','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['The Economics of Money, Banking and Financial Markets','Frederic Mishkin','9780000000008','Academic Press',2023,'5th','Economics','Textbook',4,2,'E-10','330','A student-friendly resource covering key concepts, practical applications and current issues in economics.'],
 ['Management: A Practical Introduction','Angelo Kinicki and Brian Williams','9780000000009','Academic Press',2016,'2nd','Management','Textbook',4,2,'M-03','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Essentials of Management','Harold Koontz and Heinz Weihrich','9780000000010','Academic Press',2017,'3rd','Management','Textbook',4,2,'M-04','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Organizational Behavior','Stephen Robbins and Timothy Judge','9780000000011','Academic Press',2018,'4th','Management','Textbook',4,2,'M-05','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Strategic Management','Frank Rothaermel','9780000000012','Academic Press',2019,'5th','Management','Textbook',4,2,'M-06','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Contemporary Management','Gareth Jones and Jennifer George','9780000000013','Academic Press',2020,'2nd','Management','Textbook',4,2,'M-07','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['The Fifth Discipline','Peter Senge','9780000000014','Academic Press',2021,'3rd','Management','Textbook',4,2,'M-08','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Leadership in Organizations','Gary Yukl','9780000000015','Academic Press',2022,'4th','Management','Textbook',4,2,'M-09','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Fundamentals of Management','Ricky Griffin','9780000000016','Academic Press',2023,'5th','Management','Textbook',4,2,'M-10','658','A student-friendly resource covering key concepts, practical applications and current issues in management.'],
 ['Accounting Principles','Jerry Weygandt, Paul Kimmel and Donald Kieso','9780000000017','Academic Press',2016,'2nd','Accounting','Textbook',4,2,'A-03','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Intermediate Accounting','Donald Kieso, Jerry Weygandt and Terry Warfield','9780000000018','Academic Press',2017,'3rd','Accounting','Textbook',4,2,'A-04','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Management Accounting','Ronald Hilton and David Platt','9780000000019','Academic Press',2018,'4th','Accounting','Textbook',4,2,'A-05','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Auditing and Assurance Services','Alvin Arens and Randal Elder','9780000000020','Academic Press',2019,'5th','Accounting','Textbook',4,2,'A-06','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Accounting Information Systems','Marshall Romney and Paul Steinbart','9780000000021','Academic Press',2020,'2nd','Accounting','Textbook',4,2,'A-07','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Financial Statement Analysis','K. R. Subramanyam','9780000000022','Academic Press',2021,'3rd','Accounting','Textbook',4,2,'A-08','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Advanced Accounting','Joe Ben Hoyle and Thomas Schaefer','9780000000023','Academic Press',2022,'4th','Accounting','Textbook',4,2,'A-09','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Principles of Accounting','Belverd Needles and Marian Powers','9780000000024','Academic Press',2023,'5th','Accounting','Textbook',4,2,'A-10','657','A student-friendly resource covering key concepts, practical applications and current issues in accounting.'],
 ['Investments','Zvi Bodie, Alex Kane and Alan Marcus','9780000000025','Academic Press',2016,'2nd','Finance','Textbook',4,2,'F-03','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Financial Markets and Institutions','Jeff Madura','9780000000026','Academic Press',2017,'3rd','Finance','Textbook',4,2,'F-04','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Bank Management and Financial Services','Peter Rose and Sylvia Hudgins','9780000000027','Academic Press',2018,'4th','Finance','Textbook',4,2,'F-05','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Corporate Finance','Jonathan Berk and Peter DeMarzo','9780000000028','Academic Press',2019,'5th','Finance','Textbook',4,2,'F-06','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Financial Risk Manager Handbook','Philippe Jorion','9780000000029','Academic Press',2020,'2nd','Finance','Textbook',4,2,'F-07','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['International Financial Management','Jeff Madura','9780000000030','Academic Press',2021,'3rd','Finance','Textbook',4,2,'F-08','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Banking and Financial Systems','M. L. Jhingan','9780000000031','Academic Press',2022,'4th','Finance','Textbook',4,2,'F-09','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Fundamentals of Investments','Bradford Jordan and Thomas Miller','9780000000032','Academic Press',2023,'5th','Finance','Textbook',4,2,'F-10','658.1','A student-friendly resource covering key concepts, practical applications and current issues in finance.'],
 ['Business: A Changing World','O. C. Ferrell and Geoffrey Hirt','9780000000033','Academic Press',2016,'2nd','Business Studies','Textbook',4,2,'B-03','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Understanding Business','William Nickels and James McHugh','9780000000034','Academic Press',2017,'3rd','Business Studies','Textbook',4,2,'B-04','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Entrepreneurship','Robert Hisrich and Michael Peters','9780000000035','Academic Press',2018,'4th','Business Studies','Textbook',4,2,'B-05','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Business Ethics','Andrew Ghillyer','9780000000036','Academic Press',2019,'5th','Business Studies','Textbook',4,2,'B-06','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['International Business','John Daniels and Lee Radebaugh','9780000000037','Academic Press',2020,'2nd','Business Studies','Textbook',4,2,'B-07','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Small Business Management','Justin Longenecker','9780000000038','Academic Press',2021,'3rd','Business Studies','Textbook',4,2,'B-08','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Business Communication','Mary Guffey and Dana Loewy','9780000000039','Academic Press',2022,'4th','Business Studies','Textbook',4,2,'B-09','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Innovation and Entrepreneurship','Peter Drucker','9780000000040','Academic Press',2023,'5th','Business Studies','Textbook',4,2,'B-10','650','A student-friendly resource covering key concepts, practical applications and current issues in business studies.'],
 ['Marketing: An Introduction','Gary Armstrong and Philip Kotler','9780000000041','Academic Press',2016,'2nd','Marketing','Textbook',4,2,'MK-03','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Consumer Behavior','Leon Schiffman and Joseph Wisenblit','9780000000042','Academic Press',2017,'3rd','Marketing','Textbook',4,2,'MK-04','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Marketing Research','Carl McDaniel and Roger Gates','9780000000043','Academic Press',2018,'4th','Marketing','Textbook',4,2,'MK-05','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Digital Marketing','Dave Chaffey and Fiona Ellis-Chadwick','9780000000044','Academic Press',2019,'5th','Marketing','Textbook',4,2,'MK-06','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Strategic Brand Management','Kevin Lane Keller','9780000000045','Academic Press',2020,'2nd','Marketing','Textbook',4,2,'MK-07','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Services Marketing','Christopher Lovelock and Jochen Wirtz','9780000000046','Academic Press',2021,'3rd','Marketing','Textbook',4,2,'MK-08','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Marketing Analytics','Wayne Winston','9780000000047','Academic Press',2022,'4th','Marketing','Textbook',4,2,'MK-09','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Consumer Behaviour','Michael Solomon','9780000000048','Academic Press',2023,'5th','Marketing','Textbook',4,2,'MK-10','658.8','A student-friendly resource covering key concepts, practical applications and current issues in marketing.'],
 ['Public Administration','Nicholas Henry','9780000000049','Academic Press',2016,'2nd','Public Administration','Textbook',4,2,'P-03','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Understanding Public Policy','Thomas Dye','9780000000050','Academic Press',2017,'3rd','Public Administration','Textbook',4,2,'P-04','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Theories of the Public Organization','Robert Denhardt','9780000000051','Academic Press',2018,'4th','Public Administration','Textbook',4,2,'P-05','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Public Policy: Politics, Analysis, and Alternatives','Michael Kraft and Scott Furlong','9780000000052','Academic Press',2019,'5th','Public Administration','Textbook',4,2,'P-06','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Public Management','Richard Box','9780000000053','Academic Press',2020,'2nd','Public Administration','Textbook',4,2,'P-07','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Governance: A Very Short Introduction','Mark Bevir','9780000000054','Academic Press',2021,'3rd','Public Administration','Textbook',4,2,'P-08','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Public Budgeting Systems','Robert Lee and Ronald Johnson','9780000000055','Academic Press',2022,'4th','Public Administration','Textbook',4,2,'P-09','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Administrative Thinkers','Prasad, Prasad, Satyanarayana and Pardhasaradhi','9780000000056','Academic Press',2023,'5th','Public Administration','Textbook',4,2,'P-10','351','A student-friendly resource covering key concepts, practical applications and current issues in public administration.'],
 ['Human Resource Management','Raymond Noe and John Hollenbeck','9780000000057','Academic Press',2016,'2nd','Human Resource Management','Textbook',4,2,'H-03','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['A Handbook of Human Resource Management Practice','Michael Armstrong','9780000000058','Academic Press',2017,'3rd','Human Resource Management','Textbook',4,2,'H-04','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Strategic Human Resource Management','Jeffrey Mello','9780000000059','Academic Press',2018,'4th','Human Resource Management','Textbook',4,2,'H-05','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Human Resource Management: Gaining a Competitive Advantage','Noe, Hollenbeck, Gerhart and Wright','9780000000060','Academic Press',2019,'5th','Human Resource Management','Textbook',4,2,'H-06','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Employee Training and Development','Raymond Noe','9780000000061','Academic Press',2020,'2nd','Human Resource Management','Textbook',4,2,'H-07','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Performance Management','Herman Aguinis','9780000000062','Academic Press',2021,'3rd','Human Resource Management','Textbook',4,2,'H-08','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Organizational Behaviour','Laurie Mullins','9780000000063','Academic Press',2022,'4th','Human Resource Management','Textbook',4,2,'H-09','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Compensation','George Milkovich and Jerry Newman','9780000000064','Academic Press',2023,'5th','Human Resource Management','Textbook',4,2,'H-10','658.3','A student-friendly resource covering key concepts, practical applications and current issues in human resource management.'],
 ['Research Methodology','C. R. Kothari and Gaurav Garg','9780000000065','Academic Press',2016,'2nd','Research Methodology','Textbook',4,2,'R-03','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['The Practice of Social Research','Earl Babbie','9780000000066','Academic Press',2017,'3rd','Research Methodology','Textbook',4,2,'R-04','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Business Research Methods','Alan Bryman and Emma Bell','9780000000067','Academic Press',2018,'4th','Research Methodology','Textbook',4,2,'R-05','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Research Design','John W. Creswell and J. David Creswell','9780000000068','Academic Press',2019,'5th','Research Methodology','Textbook',4,2,'R-06','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Discovering Statistics Using IBM SPSS Statistics','Andy Field','9780000000069','Academic Press',2020,'2nd','Research Methodology','Textbook',4,2,'R-07','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Qualitative Research Methods','Monique Hennink, Inge Hutter and Ajay Bailey','9780000000070','Academic Press',2021,'3rd','Research Methodology','Textbook',4,2,'R-08','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Applied Econometric Time Series','Walter Enders','9780000000071','Academic Press',2022,'4th','Research Methodology','Textbook',4,2,'R-09','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Doing Your Research Project','Judith Bell and Stephen Waters','9780000000072','Academic Press',2023,'5th','Research Methodology','Textbook',4,2,'R-10','001.42','A student-friendly resource covering key concepts, practical applications and current issues in research methodology.'],
 ['Computer Science: An Overview','J. Glenn Brookshear and Dennis Brylow','9780000000073','Academic Press',2016,'2nd','Information Technology','Textbook',4,2,'I-03','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Database System Concepts','Abraham Silberschatz and Henry Korth','9780000000074','Academic Press',2017,'3rd','Information Technology','Textbook',4,2,'I-04','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Introduction to Information Systems','R. Kelly Rainer and Brad Prince','9780000000075','Academic Press',2018,'4th','Information Technology','Textbook',4,2,'I-05','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Computer Networking: A Top-Down Approach','James Kurose and Keith Ross','9780000000076','Academic Press',2019,'5th','Information Technology','Textbook',4,2,'I-06','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Software Engineering','Ian Sommerville','9780000000077','Academic Press',2020,'2nd','Information Technology','Textbook',4,2,'I-07','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Artificial Intelligence: A Modern Approach','Stuart Russell and Peter Norvig','9780000000078','Academic Press',2021,'3rd','Information Technology','Textbook',4,2,'I-08','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Information Technology for Management','Efraim Turban and Carol Pollard','9780000000079','Academic Press',2022,'4th','Information Technology','Textbook',4,2,'I-09','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Cybersecurity Essentials','Charles Brooks and Christopher Grow','9780000000080','Academic Press',2023,'5th','Information Technology','Textbook',4,2,'I-10','004','A student-friendly resource covering key concepts, practical applications and current issues in information technology.'],
 ['Web Technologies','U. D. K. S. Jayasree','9780000000081','Academic Press',2024,'2nd','Information Technology','Textbook',4,2,'I-11','004.6','Introduces web standards, HTML, CSS, JavaScript and the technologies behind modern websites.']];
const BOOKS = RAW.map((r, i) => {
  const [title, author, isbn, publisher, year, edition, cat, type, total, avail, shelf, cls, desc] = r;
  const c = CATS[cat];
  return {id: i + 1, title, author, isbn, publisher, year, edition, cat, type, total, avail, shelf, cls, desc,
    language: 'English', library: 'Main Library', floor: c.floor, section: c.sec,
    cover: `images/book-cover-${String(((i) % 20) + 1).padStart(2, '0')}.jpg`, added: (i * 7) % 20};
});
const getBook = id => BOOKS.find(b => b.id === Number(id));
const statusOf = b => (b.type === 'Reference Book' && !b.avail) ? {k:'unavailable', t:'Unavailable', i:'x-octagon-fill'}
  : b.avail === 0 ? {k:'borrowed', t:'Currently Borrowed', i:'clock-history'}
  : b.avail <= 1 ? {k:'limited', t:'Limited Copies', i:'exclamation-triangle-fill'}
  : {k:'available', t:'Available', i:'check-circle-fill'};
const badge = b => { const s = statusOf(b); return `<span class="st st-${s.k}"><i class="bi bi-${s.i}" aria-hidden="true"></i>${s.t}</span>`; };

/* ---------- State ---------- */
const emptyCrit = () => ({q:'', title:'', author:'', subject:'', isbn:'', keywords:'', cat:'', authorSel:'', avail:'', year:'', type:''});
const S = {crit: emptyCrit(), sort: 'rel', page: 1, reserveId: null, cancelId: null, route: 'home', next: null};
const PAGE_SIZE = 6;
const KEY = 'rimLibraryReservations', KEY_USERS = 'rimLibraryUsers', KEY_SESSION = 'rimLibrarySession';

/* ---------- Storage ---------- */
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Your browser blocked saving. Reservations will not persist.', true); return false; } };
const reservations = () => load(KEY, []);

/* ---------- Accounts (demo only: stored in this browser, not a real login system) ---------- */
const users = () => load(KEY_USERS, []);
const findUser = sid => users().find(u => u.sid.toLowerCase() === String(sid).trim().toLowerCase());
const user = () => { const s = load(KEY_SESSION, null); return s ? findUser(s.sid) || null : null; };
const uidOf = u => u.sid.toLowerCase();
// Reservations belong to the logged-in student (older records without a uid are matched by student ID)
const myReservations = () => { const u = user(); return u ? reservations().filter(r => (r.uid || r.sid || '').toLowerCase() === uidOf(u)) : []; };
const initials = n => n.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
async function hashPw(pw, salt) {
  const data = new TextEncoder().encode(salt + ':' + pw);
  if (window.crypto && crypto.subtle) { const buf = await crypto.subtle.digest('SHA-256', data); return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join(''); }
  let h = 5381; data.forEach(c => { h = ((h << 5) + h + c) >>> 0; }); return 'x' + h.toString(16);
}
const newSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

/* ---------- UI helpers ---------- */
function toast(msg, warn) {
  const el = $('#appToast'); $('#toastMsg').textContent = msg;
  el.classList.toggle('text-bg-warning', !!warn); el.classList.toggle('toast-dark', !warn);
  bootstrap.Toast.getOrCreateInstance(el, {delay: 4000}).show();
}
const fmtDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric'}) : '—';
const isoToday = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

/* ---------- System states (reused by app + screen 8) ---------- */
const STATES = {
  noResults: {i:'search', v:'info', t:'No books match your search', m:'We could not find any books for this search.', h:'Check the spelling, use fewer words, or remove some filters.', a:[['Clear filters','#/results','btn-primary','clear'],['Advanced search','#/advanced','btn-outline-primary']]},
  unavailable: {i:'x-octagon', v:'danger', t:'This book is unavailable', m:'It is for use inside the library only, so it cannot be reserved.', h:'Ask staff at the Ground Floor desk, or look at similar books.', a:[['Browse similar books','#/results','btn-primary']]},
  noReservations: {i:'bookmark', v:'info', t:'You have no reservations', m:'Books you reserve will appear here.', h:'Find a book and choose Reserve This Book.', a:[['Browse books','#/results','btn-primary']]},
  invalidSearch: {i:'exclamation-circle', v:'warning', t:'Please check your search', m:'Enter at least 2 letters or numbers, for example “finance” or “Kotler”.', h:'Symbols alone cannot be searched.', a:[['Try a popular search','#/home','btn-primary']]},
  missingForm: {i:'pencil-square', v:'warning', t:'Some information is missing', m:'Complete the highlighted boxes to continue.', h:'Each box shows what to fix. Your other answers are kept.', a:[['Go to reservation form','#/results','btn-primary']]},
  success: {i:'check-lg', v:'ok', t:'Reservation successful', m:'Your reservation ID is shown on screen and saved in My Reservations.', h:'Collect your book on the date you selected.', a:[['View My Reservations','#/my','btn-primary']]},
  cancelled: {i:'trash', v:'ok', t:'Reservation cancelled', m:'The reservation was cancelled and the copy is released to other students.', h:'You can reserve again at any time.', a:[['Browse books','#/results','btn-primary'],['My reservations','#/my','btn-outline-primary']]},
  notFound: {i:'question-circle', v:'danger', t:'Book not found', m:'This book record does not exist or the link is out of date.', h:'Search again by title, author or ISBN.', a:[['Search books','#/results','btn-primary','clear'],['Go home','#/home','btn-outline-primary']]}
};
const stateHtml = (k, card = true) => {
  const s = STATES[k], tone = s.v === 'ok' ? 'success' : s.v;
  return `<div class="${card ? 'state-card' : 'text-center py-4'}"><div class="state-icon ${s.v}"><i class="bi bi-${s.i}" aria-hidden="true"></i></div>
  <h2 class="h5">${s.t}</h2><p>${s.m}</p>
  <div class="alert alert-${tone} py-2" role="status"><i class="bi bi-lightbulb me-1" aria-hidden="true"></i>${s.h}</div>
  <div class="d-flex gap-2 justify-content-center flex-wrap">${s.a.map(a => `<a class="btn ${a[2]}" href="${a[1]}" ${a[3] ? `data-act="${a[3]}"` : ''}>${a[0]}</a>`).join('')}</div></div>`;
};

/* ---------- Search logic ---------- */
const RANGE = v => v ? v.split('-').map(Number) : null;
function hay(b) { return `${b.title} ${b.author} ${b.cat} ${b.desc} ${b.isbn} ${b.publisher}`.toLowerCase(); }
function matches(b, c) {
  const has = (v, t) => v.toLowerCase().includes(t.toLowerCase().trim());
  if (c.title && !has(b.title, c.title)) return false;
  if (c.author && !has(b.author, c.author)) return false;
  if (c.subject && !has(b.cat + ' ' + b.section + ' ' + b.desc, c.subject)) return false;
  if (c.isbn && !b.isbn.includes(c.isbn.replace(/[-\s]/g, ''))) return false;
  if (c.keywords && !c.keywords.toLowerCase().split(/\s+/).filter(Boolean).every(t => hay(b).includes(t))) return false;
  if (c.cat && b.cat !== c.cat) return false;
  if (c.authorSel && b.author !== c.authorSel) return false;
  const unavailable = b.avail === 0;
  if (c.avail === 'available' && unavailable) return false;
  if (c.avail === 'unavailable' && !unavailable) return false;
  const r = RANGE(c.year); if (r && (b.year < r[0] || b.year > r[1])) return false;
  if (c.type && b.type !== c.type) return false;
  if (c.q) { const t = c.q.toLowerCase().replace(/[-]/g, '').split(/\s+/).filter(Boolean); const h = hay(b).replace(/-/g, ''); if (!t.every(x => h.includes(x))) return false; }
  return true;
}
function score(b, c) {
  let s = 0; const t = (c.q || '').toLowerCase().split(/\s+/).filter(Boolean);
  t.forEach(x => { if (b.title.toLowerCase().includes(x)) s += 3; if (b.author.toLowerCase().includes(x)) s += 2; if (b.cat.toLowerCase().includes(x)) s += 1; });
  return s;
}
function results() {
  const list = BOOKS.filter(b => matches(b, S.crit));
  if (S.sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
  else if (S.sort === 'recent') list.sort((a, b) => a.added - b.added);
  else list.sort((a, b) => score(b, S.crit) - score(a, S.crit) || a.title.localeCompare(b.title));
  return list;
}
const validQuery = q => !q || (q.trim().length >= 2 && /[a-z0-9]/i.test(q));
function runSearch(q) {
  S.crit = emptyCrit(); S.crit.q = (q || '').trim(); S.page = 1;
  if (location.hash === '#/results') renderResults(); else location.hash = '#/results';
}

/* ---------- Components ---------- */
const bookCard = b => `<div class="col-6 col-md-4 col-lg-3"><article class="book-card"><a href="#/details/${b.id}" aria-label="View details for ${esc(b.title)}"><img src="${b.cover}" alt="Cover of ${esc(b.title)}" loading="lazy"></a>
<div class="card-body"><h3><a class="text-decoration-none text-reset" href="#/details/${b.id}">${esc(b.title)}</a></h3><p class="meta">${esc(b.author)}</p>${badge(b)}<a class="btn btn-outline-primary btn-sm mt-auto" href="#/details/${b.id}">View Details</a></div></article></div>`;

function suggestions(q) {
  q = q.trim().toLowerCase(); if (q.length < 2) return [];
  const out = [];
  BOOKS.forEach(b => { if (b.title.toLowerCase().includes(q)) out.push({t:b.title, i:'book'}); });
  [...new Set(BOOKS.map(b => b.author))].forEach(a => { if (a.toLowerCase().includes(q)) out.push({t:a, i:'person'}); });
  Object.keys(CATS).forEach(c => { if (c.toLowerCase().includes(q)) out.push({t:c, i:'tag'}); });
  return out.slice(0, 6);
}
function attachSuggest(input, list, form) {
  const hide = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); };
  input.addEventListener('input', () => {
    const s = suggestions(input.value);
    list.innerHTML = s.map(x => `<li class="list-group-item p-0"><button type="button" class="list-group-item list-group-item-action" data-sg="${esc(x.t)}"><i class="bi bi-${x.i}" aria-hidden="true"></i>${esc(x.t)}</button></li>`).join('');
    list.hidden = !s.length;
  });
  list.addEventListener('click', e => { const b = e.target.closest('[data-sg]'); if (b) { input.value = b.dataset.sg; hide(); form.requestSubmit(); } });
  input.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); if (e.key === 'ArrowDown') { const f = list.querySelector('button'); if (f) { e.preventDefault(); f.focus(); } } });
  list.addEventListener('keydown', e => { const bs = $$('button', list), i = bs.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (bs[i + 1] || bs[0]).focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (bs[i - 1] || input).focus(); } if (e.key === 'Escape') { hide(); input.focus(); } });
  document.addEventListener('click', e => { if (!form.contains(e.target)) hide(); });
}

/* ---------- Screen 01 ---------- */
function renderHome() {
  $('#popularChips').innerHTML = ['Economics','Marketing','Research methods','Kotler','Accounting','Human resource'].map(x => `<button type="button" class="chip" data-q="${x}">${x}</button>`).join('');
  $('#homeCats').innerHTML = Object.entries(CATS).map(([n, c]) => `<div class="col-6 col-md-4 col-lg-3 col-xl"><button class="cat-card" type="button" data-cat="${esc(n)}"><i class="bi bi-${c.icon}" aria-hidden="true"></i><span>${n}<small>${BOOKS.filter(b => b.cat === n).length} books</small></span></button></div>`).join('');
  $('#homeFeatured').innerHTML = [4, 10, 1, 14].map(id => bookCard(getBook(id))).join('');
  $('#homeRecent').innerHTML = [...BOOKS].sort((a, b) => a.added - b.added).slice(0, 4).map(bookCard).join('');
}

/* ---------- Screen 02 ---------- */
function fillFilters() {
  const opt = (arr, all) => `<option value="">${all}</option>` + arr.map(x => `<option>${esc(x)}</option>`).join('');
  $('#fSubject').innerHTML = opt(Object.keys(CATS), 'All subjects');
  $('#fAuthor').innerHTML = opt([...new Set(BOOKS.map(b => b.author))].sort(), 'All authors');
  $('#aCat').innerHTML = opt(Object.keys(CATS), 'All categories');
}
function renderResults() {
  const c = S.crit, input = $('#resInput'); input.value = c.q;
  $('#fSubject').value = c.cat; $('#fAuthor').value = c.authorSel; $('#fYear').value = c.year; $('#fAvail').value = c.avail; $('#fType').value = c.type; $('#sortSel').value = S.sort;
  const alertBox = $('#resAlert'); alertBox.innerHTML = '';
  if (!validQuery(c.q)) {
    $('#resSummary').textContent = 'Search could not run.'; $('#resList').innerHTML = stateHtml('invalidSearch'); $('#resPager').innerHTML = '';
    alertBox.innerHTML = `<div class="alert alert-warning" role="alert"><i class="bi bi-exclamation-triangle me-1"></i>“${esc(c.q)}” is not a valid search.</div>`; return;
  }
  const list = results(), pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE)); S.page = Math.min(S.page, pages);
  const desc = [c.q && `“${esc(c.q)}”`, c.title && `title “${esc(c.title)}”`, c.author && `author “${esc(c.author)}”`, c.subject && `subject “${esc(c.subject)}”`, c.isbn && `ISBN ${esc(c.isbn)}`, c.keywords && `keywords “${esc(c.keywords)}”`].filter(Boolean).join(', ');
  $('#resSummary').innerHTML = `<strong>${list.length}</strong> result${list.length === 1 ? '' : 's'}${desc ? ' for ' + desc : ' — all books'}`;
  if (!list.length) { $('#resList').innerHTML = stateHtml('noResults'); $('#resPager').innerHTML = ''; return; }
  $('#resList').innerHTML = list.slice((S.page - 1) * PAGE_SIZE, S.page * PAGE_SIZE).map(b => `<article class="result-card"><div class="row g-3"><div class="col-3 col-sm-2"><a href="#/details/${b.id}"><img src="${b.cover}" alt="Cover of ${esc(b.title)}" loading="lazy"></a></div>
    <div class="col-9 col-sm-10"><h2><a class="text-decoration-none" href="#/details/${b.id}">${esc(b.title)}</a></h2><p class="mb-1">${esc(b.author)}</p>
    <p class="meta mb-2">${b.year} · ${b.edition} edition · ISBN ${b.isbn}<br>${b.cat} · ${b.type}</p>
    <div class="d-flex flex-wrap align-items-center gap-2">${badge(b)}<span class="meta">${b.avail} of ${b.total} copies in</span></div>
    <a class="btn btn-primary btn-sm mt-3" href="#/details/${b.id}">View Details</a></div></div></article>`).join('');
  $('#resPager').innerHTML = pages < 2 ? '' : Array.from({length: pages}, (_, i) => `<li class="page-item ${i + 1 === S.page ? 'active' : ''}"><button class="page-link" data-page="${i + 1}" ${i + 1 === S.page ? 'aria-current="page"' : ''}>${i + 1}</button></li>`).join('');
}

/* ---------- Screen 04 ---------- */
const reserveLabel = () => user() ? 'Reserve This Book' : 'Log in to Reserve';
function renderDetails(id) {
  const b = getBook(id), box = $('#detailsBody');
  if (!b) { box.innerHTML = stateHtml('notFound', false); return; }
  const st = statusOf(b), canReserve = st.k !== 'unavailable';
  const note = st.k === 'unavailable' ? `<div class="alert alert-danger" role="alert"><i class="bi bi-x-octagon me-1"></i>This is a reference book for use inside the library. It cannot be reserved.</div>`
    : st.k === 'borrowed' ? `<div class="alert alert-warning" role="alert"><i class="bi bi-clock-history me-1"></i>All copies are currently borrowed. You can still reserve and you will be contacted when a copy returns.</div>`
    : st.k === 'limited' ? `<div class="alert alert-warning" role="status"><i class="bi bi-exclamation-triangle me-1"></i>Only ${b.avail} copy left. Reserve soon.</div>` : '';
  const row = (k, v) => `<dt>${k}</dt><dd>${esc(v)}</dd>`;
  box.innerHTML = `<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="#/home">Home</a></li><li class="breadcrumb-item"><a href="#/results">Search results</a></li><li class="breadcrumb-item active" aria-current="page">Book details</li></ol></nav>
  <div class="row g-4"><div class="col-md-4 col-lg-3 text-center text-md-start"><img class="detail-cover" src="${b.cover}" alt="Cover of ${esc(b.title)}"></div>
  <div class="col-md-8 col-lg-9"><p class="eyebrow text-success fw-semibold mb-1">${b.cat} · ${b.type}</p><h1 class="h2" tabindex="-1">${esc(b.title)}</h1><p class="lead mb-2">by ${esc(b.author)}</p>${badge(b)}
  <p class="mt-3">${esc(b.desc)}</p>${note}
  <div class="row g-2 mb-3"><div class="col-4"><div class="stat-box"><strong>${b.total}</strong>Total copies</div></div><div class="col-4"><div class="stat-box"><strong>${b.avail}</strong>Available</div></div><div class="col-4"><div class="stat-box"><strong>${b.total - b.avail}</strong>Borrowed</div></div></div>
  <div class="d-flex flex-wrap gap-2 mb-4"><a class="btn btn-primary btn-lg ${canReserve ? '' : 'disabled'}" href="#/reserve/${b.id}" ${canReserve ? '' : 'aria-disabled="true" tabindex="-1"'}><i class="bi bi-${user() ? 'bookmark-plus' : 'box-arrow-in-right'} me-1"></i>${reserveLabel()}</a><a class="btn btn-outline-primary btn-lg" href="#/shelf/${b.id}"><i class="bi bi-geo-alt me-1"></i>Find on Shelf</a></div>
  ${canReserve && !user() ? '<p class="small text-muted mb-4"><i class="bi bi-person-lock me-1"></i>You need to log in with your student account to borrow or reserve a book.</p>' : ''}
  <div class="row g-3"><div class="col-lg-6"><div class="info-card"><h2 class="h6">Book information</h2><dl class="mb-0">${row('ISBN', b.isbn)}${row('Publisher', b.publisher)}${row('Publication year', b.year)}${row('Edition', b.edition)}${row('Language', b.language)}${row('Subject', b.cat)}</dl></div></div>
  <div class="col-lg-6"><div class="info-card"><h2 class="h6">Where to find it</h2><dl class="mb-0">${row('Borrowing status', st.t)}${row('Classification number', b.cls)}${row('Library', b.library + ' · ' + b.floor)}${row('Section', b.section)}${row('Shelf location', b.shelf)}</dl></div></div></div></div></div>`;
  const similar = BOOKS.filter(x => x.cat === b.cat && x.id !== b.id);
  if (st.k === 'unavailable' || st.k === 'borrowed') box.innerHTML += `<h2 class="h5 mt-5">Similar books</h2><div class="row g-3">${similar.slice(0, 4).map(bookCard).join('') || '<p class="text-muted">No similar books found.</p>'}</div>`;
}

/* ---------- Screen 05 ---------- */
const FLOORS = {
  'Ground Floor': [['Economics and Management','graph-up-arrow'],['Accounting','calculator'],['Finance and Banking','bank'],['Business Studies','briefcase'],['Circulation Desk','person-badge',1],['Entrance','door-open',1]],
  'First Floor': [['Marketing','megaphone'],['Public Administration','building'],['Human Resources','people'],['Research Methodology','clipboard-data'],['Information Technology','laptop'],['Stairs / Lift','arrow-up-square',1]]
};
function renderShelf(id) {
  const b = getBook(id), box = $('#shelfBody');
  if (!b) { box.innerHTML = stateHtml('notFound', false); return; }
  const pre = b.shelf.split('-')[0], n = Number(b.shelf.split('-')[1]);
  const steps = [`Enter the <strong>${b.library}</strong>.`, b.floor === 'Ground Floor' ? 'Stay on the <strong>Ground Floor</strong>.' : 'Take the stairs or lift to the <strong>First Floor</strong>.', `Find the <strong>${b.section}</strong> section (highlighted on the plan).`, `Look for shelf <strong>${b.shelf}</strong>. Shelf labels start with “${pre}”.`, `Match the classification number <strong>${b.cls}</strong> on the book spine label. Books are in number order, left to right.`];
  const plan = FLOORS[b.floor].map(([name, ic, fixed]) => `<div class="fp ${name === b.section ? 'target' : ''} ${fixed ? 'fixed' : ''}"><i class="bi bi-${ic}" aria-hidden="true"></i>${name}${name === b.section ? '<span class="visually-hidden"> (your section)</span><small>You need this section</small>' : ''}</div>`).join('');
  const bays = Array.from({length: 8}, (_, i) => `<div class="bay ${i + 1 === n || (n > 8 && i === 7) ? 'target' : ''}"><div class="spines" aria-hidden="true">${Array.from({length: 9}, (_, k) => `<i style="height:${22 + ((k * 7 + i * 5) % 22)}px"></i>`).join('')}</div>${pre}-${String(i + 1).padStart(2, '0')}</div>`).join('');
  box.innerHTML = `<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="#/home">Home</a></li><li class="breadcrumb-item"><a href="#/details/${b.id}">Book details</a></li><li class="breadcrumb-item active" aria-current="page">Find on shelf</li></ol></nav>
  <h1 class="h2" tabindex="-1">Find “${esc(b.title)}” on the shelf</h1><p class="text-muted">${esc(b.author)} · ${badge(b)}</p>
  <div class="row g-3 mb-4"><div class="col-6 col-md"><div class="loc-tile"><span>Library</span><strong>${b.library}</strong></div></div><div class="col-6 col-md"><div class="loc-tile"><span>Floor</span><strong>${b.floor}</strong></div></div><div class="col-12 col-md-4"><div class="loc-tile"><span>Section</span><strong>${b.section}</strong></div></div><div class="col-6 col-md"><div class="loc-tile"><span>Shelf</span><strong>${b.shelf}</strong></div></div><div class="col-6 col-md"><div class="loc-tile"><span>Classification</span><strong>${b.cls}</strong></div></div></div>
  <div class="row g-4"><div class="col-lg-5"><div class="info-card"><h2 class="h5">Step-by-step directions</h2><ol class="steps mt-2">${steps.map(s => `<li><span>${s}</span></li>`).join('')}</ol></div></div>
  <div class="col-lg-7"><div class="info-card mb-3"><h2 class="h5">${b.floor} layout</h2><p class="small text-muted">Simplified illustration, not to scale.</p><div class="floor-plan" role="img" aria-label="Floor plan. Your section, ${b.section}, is highlighted.">${plan}</div></div>
  <div class="info-card"><h2 class="h5">Shelf bays in ${b.section}</h2><p class="small text-muted">Highlighted bay: <strong>${b.shelf}</strong></p><div class="shelf-row">${bays}</div></div></div></div>
  <div class="alert alert-info mt-4" role="note"><i class="bi bi-info-circle me-1"></i>This guide shows where the book belongs. It does not track live position or whether the copy is on the shelf right now. Ask staff if you cannot find it.</div>
  <div class="d-flex flex-wrap gap-2"><a class="btn btn-primary" href="#/reserve/${b.id}"><i class="bi bi-${user() ? 'bookmark-plus' : 'box-arrow-in-right'} me-1"></i>${reserveLabel()}</a><a class="btn btn-outline-primary" href="#/details/${b.id}">Back to book details</a></div>`;
}

/* ---------- Screen 06 ---------- */
const FIELDS = ['rName', 'rSid', 'rEmail', 'rPhone', 'rCollect', 'rAgree'];
function renderReserve(id) {
  const b = getBook(id), body = $('#reserveBody'), form = $('#reserveForm');
  if (!b) { body.hidden = true; let nf = $('#reserveNF'); if (!nf) { nf = document.createElement('div'); nf.id = 'reserveNF'; body.after(nf); } nf.innerHTML = stateHtml('notFound', false); return; }
  const nf = $('#reserveNF'); if (nf) nf.remove(); body.hidden = false;
  S.reserveId = b.id; $('#resBack').href = `#/details/${b.id}`; $('#resBack').textContent = 'Book details'; $('#resCancelLink').href = `#/details/${b.id}`;
  $('#formAlert').innerHTML = ''; form.reset(); FIELDS.forEach(f => $('#' + f).classList.remove('is-invalid'));
  $('#rDate').value = isoToday(); $('#rCollect').min = isoToday(1); $('#rCollect').max = isoToday(14);
  const me = user(); if (me) { $('#rName').value = me.name; $('#rSid').value = me.sid; $('#rEmail').value = me.email; $('#rPhone').value = me.phone; }
  $('#reserveBook').innerHTML = `<div class="info-card"><h2 class="h6">Selected book</h2><div class="d-flex gap-3"><img src="${b.cover}" alt="Cover of ${esc(b.title)}" style="width:80px;border-radius:.4rem;aspect-ratio:3/4;object-fit:cover"><div><strong>${esc(b.title)}</strong><p class="meta mb-1">${esc(b.author)}<br>${b.edition} edition · ${b.year}</p>${badge(b)}</div></div><hr><p class="meta mb-0">Collect from: Circulation Desk, ${b.library}<br>Shelf ${b.shelf} · ${b.floor}</p></div>
  ${b.avail === 0 ? '<div class="alert alert-warning mt-3 small" role="note">All copies are borrowed. Your reservation will be a hold.</div>' : ''}`;
  if (statusOf(b).k === 'unavailable') { $('#formAlert').innerHTML = stateHtml('unavailable', false); form.hidden = true; } else form.hidden = false;
}
function setErr(id, msg) { const f = $('#' + id); f.classList.toggle('is-invalid', !!msg); const fb = $('#fb-' + id); if (fb) fb.textContent = msg || ''; return !!msg; }
// Shared field checks: return an error message, or '' when the value is fine
const chk = {
  name: v => v.length < 3 ? 'Enter your full name (at least 3 characters).' : '',
  sid: v => !/^[a-z0-9]{5,}$/i.test(v) ? 'Enter a valid student ID: letters and numbers only, at least 5 characters.' : '',
  email: v => !v ? 'Enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email, for example name@example.com.' : '',
  phone: v => !/^(\+?975[-\s]?)?\d{8}$/.test(v.replace(/\s/g, '')) ? 'Enter an 8-digit contact number, for example 17123456.' : '',
  pass: v => v.length < 8 ? 'Use at least 8 characters.' : !/[a-z]/i.test(v) || !/\d/.test(v) ? 'Include at least one letter and one number.' : ''
};
function validateForm() {
  const v = id => $('#' + id).value.trim(); let n = 0;
  n += setErr('rName', chk.name(v('rName')));
  n += setErr('rSid', chk.sid(v('rSid')));
  n += setErr('rEmail', chk.email(v('rEmail')));
  n += setErr('rPhone', chk.phone(v('rPhone')));
  const d = v('rCollect'); let dm = '';
  if (!d) dm = 'Choose a collection date.'; else { const dt = new Date(d + 'T00:00:00'); if (d < isoToday(1)) dm = 'Choose a date from tomorrow onwards.'; else if (d > isoToday(14)) dm = 'Choose a date within the next 14 days.'; else if ([0, 6].includes(dt.getDay())) dm = 'The library is closed at weekends. Choose a weekday.'; }
  n += setErr('rCollect', dm);
  n += setErr('rAgree', $('#rAgree').checked ? '' : 'You must agree before reserving.');
  return n;
}
function newId() { const ids = reservations().map(r => r.id); let id; do { id = 'RIM-' + isoToday().replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(); } while (ids.includes(id)); return id; }
function submitReservation(e) {
  e.preventDefault(); const alertBox = $('#formAlert'); alertBox.innerHTML = '';
  const b = getBook(S.reserveId); if (!b) return;
  const errs = validateForm();
  if (errs) { alertBox.innerHTML = `<div class="alert alert-danger" role="alert"><strong><i class="bi bi-exclamation-octagon me-1"></i>${errs} item${errs > 1 ? 's need' : ' needs'} your attention.</strong> Fix the highlighted boxes and try again.</div>`; const first = $('#reserveForm .is-invalid'); first.focus(); return; }
  const me = user(); if (!me) { S.next = location.hash; location.hash = '#/login'; return; }
  if (myReservations().some(r => r.bookId === b.id && !r.cancelled)) { alertBox.innerHTML = `<div class="alert alert-warning" role="alert"><i class="bi bi-info-circle me-1"></i>You already have an active reservation for this book. <a href="#/my" class="alert-link">View My Reservations</a></div>`; return; }
  const r = {id: newId(), uid: uidOf(me), bookId: b.id, name: $('#rName').value.trim(), sid: $('#rSid').value.trim(), email: $('#rEmail').value.trim(), phone: $('#rPhone').value.trim(), reserved: $('#rDate').value, collect: $('#rCollect').value, created: Date.now(), cancelled: false};
  const all = reservations(); all.unshift(r);
  if (!save(KEY, all)) return;
  updateCount(); $('#successId').textContent = r.id; $('#successText').textContent = `“${b.title}” is reserved for collection on ${fmtDate(r.collect)}.`; $('#successShelf').href = `#/shelf/${b.id}`;
  bootstrap.Modal.getOrCreateInstance($('#successModal')).show();
}

/* ---------- Screen 07 ---------- */
function effStatus(r) {
  if (r.cancelled) return {t:'Cancelled', k:'cancelled', i:'x-circle'};
  const s = (Date.now() - r.created) / 1000;
  return s > 90 ? {t:'Ready for Collection', k:'ready', i:'check-circle-fill'} : s > 30 ? {t:'Confirmed', k:'confirmed', i:'patch-check-fill'} : {t:'Pending', k:'pending', i:'hourglass-split'};
}
const resBadge = r => { const s = effStatus(r); return `<span class="st st-${s.k}"><i class="bi bi-${s.i}" aria-hidden="true"></i>${s.t}</span>`; };
function updateCount() { const n = myReservations().filter(r => !r.cancelled).length; const el = $('#navCount'); el.textContent = n; el.hidden = !n; }
function renderMy() {
  const list = myReservations(), box = $('#myBody');
  if (!list.length) { box.innerHTML = `<div class="state-card">${stateHtml('noReservations', false)}</div>`; return; }
  box.innerHTML = list.map(r => { const b = getBook(r.bookId); return `<article class="res-card"><div class="row g-3 align-items-center"><div class="col-auto"><img src="${b.cover}" alt="Cover of ${esc(b.title)}"></div>
  <div class="col"><h2 class="h5 mb-1">${esc(b.title)}</h2><p class="meta mb-2">Reservation ID: <strong>${r.id}</strong><br>Reserved: ${fmtDate(r.reserved)} · Collect: ${fmtDate(r.collect)}</p>${resBadge(r)}</div>
  <div class="col-12 col-md-auto d-flex flex-wrap gap-2"><button class="btn btn-outline-primary btn-sm" data-view="${r.id}">View details</button>${r.cancelled ? `<a class="btn btn-primary btn-sm" href="#/details/${b.id}">Reserve again</a>` : `<a class="btn btn-outline-primary btn-sm" href="#/shelf/${b.id}">Find on shelf</a><button class="btn btn-outline-danger btn-sm" data-cancel="${r.id}">Cancel</button>`}</div></div></article>`; }).join('');
}

/* ---------- Screen 08 ---------- */
function renderStates() { $('#statesGrid').innerHTML = Object.keys(STATES).map(k => `<div class="col-md-6 col-xl-3">${stateHtml(k)}</div>`).join(''); }

/* ---------- Login / Register ---------- */
const alertHtml = (kind, icon, msg) => `<div class="alert alert-${kind} py-2" role="alert"><i class="bi bi-${icon} me-1" aria-hidden="true"></i>${msg}</div>`;
function renderLogin(mode) {
  const reg = mode === 'register';
  $('#loginForm').hidden = reg; $('#registerForm').hidden = !reg;
  $('#tabLogin').classList.toggle('active', !reg); $('#tabRegister').classList.toggle('active', reg);
  $('#tabLogin').setAttribute('aria-selected', String(!reg)); $('#tabRegister').setAttribute('aria-selected', String(reg));
  $('#authTitle').textContent = reg ? 'Create your student account' : 'Log in to your account';
  $('#authLead').textContent = reg ? 'One account lets you reserve books, track your reservations and keep your details saved.' : 'Log in with your Student ID to borrow or reserve books.';
  let note = '';
  const m = /^#\/reserve\/(\d+)/.exec(S.next || ''), b = m && getBook(m[1]);
  if (b) note = alertHtml('info', 'info-circle', `Please log in or register to reserve <strong>${esc(b.title)}</strong>.`);
  else if (S.next) note = alertHtml('info', 'info-circle', 'Please log in to continue.');
  $('#authNotice').innerHTML = note;
  ['loginForm', 'registerForm'].forEach(f => { $('#' + f).reset(); $$('.is-invalid', $('#' + f)).forEach(x => x.classList.remove('is-invalid')); });
  $('#loginAlert').innerHTML = ''; $('#registerAlert').innerHTML = '';
}
function afterAuth(msg) {
  const to = S.next && !/^#\/(login|register)/.test(S.next) ? S.next : '#/home'; S.next = null;
  renderAuthNav(); updateCount(); toast(msg);
  if (location.hash === to) route(); else location.hash = to;
}
async function submitLogin(e) {
  e.preventDefault(); const sid = $('#lSid').value.trim(), pw = $('#lPass').value;
  let n = 0; n += setErr('lSid', sid ? '' : 'Enter your Student ID.'); n += setErr('lPass', pw ? '' : 'Enter your password.');
  const box = $('#loginAlert'); box.innerHTML = '';
  if (n) { $('#loginForm .is-invalid').focus(); return; }
  const u = findUser(sid);
  const ok = u && await hashPw(pw, u.salt) === u.hash;
  if (!ok) { box.innerHTML = alertHtml('danger', 'exclamation-octagon', '<strong>Student ID or password is incorrect.</strong> Check both and try again, or create an account.'); $('#lPass').value = ''; $('#lPass').focus(); return; }
  if (!save(KEY_SESSION, {sid: u.sid})) return;
  afterAuth(`Welcome back, ${u.name.split(' ')[0]}.`);
}
async function submitRegister(e) {
  e.preventDefault(); const v = id => $('#' + id).value.trim(); let n = 0;
  n += setErr('gName', chk.name(v('gName')));
  n += setErr('gSid', chk.sid(v('gSid')) || (findUser(v('gSid')) ? 'An account with this Student ID already exists. Log in instead.' : ''));
  n += setErr('gEmail', chk.email(v('gEmail')));
  n += setErr('gPhone', chk.phone(v('gPhone')));
  n += setErr('gPass', chk.pass($('#gPass').value));
  n += setErr('gPass2', $('#gPass2').value !== $('#gPass').value ? 'Passwords do not match.' : '');
  const box = $('#registerAlert'); box.innerHTML = '';
  if (n) { box.innerHTML = alertHtml('danger', 'exclamation-octagon', `<strong>${n} item${n > 1 ? 's need' : ' needs'} your attention.</strong> Fix the highlighted boxes and try again.`); $('#registerForm .is-invalid').focus(); return; }
  const salt = newSalt(), u = {sid: v('gSid'), name: v('gName'), email: v('gEmail'), phone: v('gPhone'), salt, hash: await hashPw($('#gPass').value, salt), created: Date.now()};
  const all = users(); all.push(u);
  if (!save(KEY_USERS, all) || !save(KEY_SESSION, {sid: u.sid})) return;
  afterAuth(`Account created. Welcome, ${u.name.split(' ')[0]}.`);
}
function logout() {
  try { localStorage.removeItem(KEY_SESSION); } catch (e) { /* ignore */ }
  const same = location.hash === '#/home'; S.next = null; renderAuthNav(); updateCount(); toast('You have been logged out.');
  if (same) route(); else location.hash = '#/home';
}
function renderAuthNav() {
  const u = user(), box = $('#authNav');
  box.innerHTML = !u ? `<a class="btn btn-primary btn-sm" href="#/login"><i class="bi bi-box-arrow-in-right me-1" aria-hidden="true"></i>Log in</a>`
    : `<div class="dropdown"><button class="btn btn-outline-primary btn-sm dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu for ${esc(u.name)}"><span class="avatar avatar-sm" aria-hidden="true">${esc(initials(u.name))}</span><span class="d-none d-sm-inline">${esc(u.name.split(' ')[0])}</span></button>
    <ul class="dropdown-menu dropdown-menu-end"><li><span class="dropdown-item-text small text-muted">Signed in as<br><strong class="text-body">${esc(u.name)}</strong><br>${esc(u.sid)}</span></li><li><hr class="dropdown-divider"></li>
    <li><a class="dropdown-item" href="#/profile"><i class="bi bi-person-circle me-2" aria-hidden="true"></i>My Profile</a></li><li><a class="dropdown-item" href="#/my"><i class="bi bi-bookmark-check me-2" aria-hidden="true"></i>My Reservations</a></li>
    <li><hr class="dropdown-divider"></li><li><button class="dropdown-item" type="button" data-logout><i class="bi bi-box-arrow-right me-2" aria-hidden="true"></i>Log out</button></li></ul></div>`;
}

/* ---------- Profile ---------- */
function renderProfile() {
  const u = user(), mine = myReservations(), active = mine.filter(r => !r.cancelled);
  $('#pAvatar').textContent = initials(u.name); $('#pHeadName').textContent = u.name; $('#pHeadSid').textContent = 'Student ID: ' + u.sid;
  $('#pActive').textContent = active.length; $('#pTotal').textContent = mine.length;
  $('#pSince').textContent = 'Member since ' + new Date(u.created || Date.now()).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'});
  $('#pName').value = u.name; $('#pSid').value = u.sid; $('#pEmail').value = u.email; $('#pPhone').value = u.phone;
  ['profileForm', 'passForm'].forEach(f => $$('.is-invalid', $('#' + f)).forEach(x => x.classList.remove('is-invalid')));
  $('#profileAlert').innerHTML = ''; $('#passAlert').innerHTML = ''; $('#passForm').reset();
  $('#pRecent').innerHTML = !mine.length ? `<p class="text-muted mb-2">You have not reserved any books yet.</p><a class="btn btn-primary btn-sm" href="#/results">Browse books</a>`
    : `<ul class="list-unstyled mb-3">${mine.slice(0, 3).map(r => { const b = getBook(r.bookId); return `<li class="d-flex align-items-center gap-3 py-2 border-bottom"><img src="${b.cover}" alt="" style="width:44px;aspect-ratio:3/4;object-fit:cover;border-radius:.3rem"><div class="flex-grow-1"><a class="fw-semibold text-decoration-none" href="#/details/${b.id}">${esc(b.title)}</a><div class="meta">Collect: ${fmtDate(r.collect)}</div></div>${resBadge(r)}</li>`; }).join('')}</ul><a class="btn btn-outline-primary btn-sm" href="#/my">View all reservations</a>`;
}
function submitProfile(e) {
  e.preventDefault(); const v = id => $('#' + id).value.trim(); let n = 0;
  n += setErr('pName', chk.name(v('pName'))); n += setErr('pEmail', chk.email(v('pEmail'))); n += setErr('pPhone', chk.phone(v('pPhone')));
  const box = $('#profileAlert'); box.innerHTML = '';
  if (n) { $('#profileForm .is-invalid').focus(); return; }
  const all = users(), u = all.find(x => x.sid.toLowerCase() === uidOf(user()));
  Object.assign(u, {name: v('pName'), email: v('pEmail'), phone: v('pPhone')});
  if (!save(KEY_USERS, all)) return;
  renderAuthNav(); renderProfile(); $('#profileAlert').innerHTML = alertHtml('success', 'check-circle-fill', 'Your details were saved.');
}
async function submitPassword(e) {
  e.preventDefault(); const old = $('#cOld').value, nw = $('#cNew').value; let n = 0;
  const all = users(), u = all.find(x => x.sid.toLowerCase() === uidOf(user())), box = $('#passAlert'); box.innerHTML = '';
  n += setErr('cOld', !old ? 'Enter your current password.' : await hashPw(old, u.salt) !== u.hash ? 'Current password is incorrect.' : '');
  n += setErr('cNew', chk.pass(nw) || (nw === old ? 'Choose a password different from the current one.' : ''));
  n += setErr('cNew2', $('#cNew2').value !== nw ? 'Passwords do not match.' : '');
  if (n) { $('#passForm .is-invalid').focus(); return; }
  u.salt = newSalt(); u.hash = await hashPw(nw, u.salt);
  if (!save(KEY_USERS, all)) return;
  $('#passForm').reset(); box.innerHTML = alertHtml('success', 'check-circle-fill', 'Your password was changed.');
}

/* ---------- Router ---------- */
const ROUTES = {home: renderHome, results: renderResults, advanced: () => {}, details: renderDetails, shelf: renderShelf, reserve: renderReserve, my: renderMy, states: renderStates, login: renderLogin, profile: renderProfile};
const PROTECTED = ['reserve', 'my', 'profile'];   // screens that need a logged-in student

/* Navbar highlight. Categories and About Library are scroll targets on the Home screen,
   so the active tab depends on both the route and how far the page is scrolled. */
const SPY = ['categories', 'services'];
function spyCurrent() {
  if (S.route !== 'home') return null;
  let cur = null;
  SPY.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 140) cur = id; });
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4, sv = document.getElementById('services');
  if (atBottom && sv && sv.getBoundingClientRect().top < window.innerHeight) cur = 'services';  // short last section can't reach the top
  return cur;
}
function updateNav() {
  const key = S.route, spy = spyCurrent();
  $$('[data-nav],[data-scroll]').forEach(a => {
    const on = a.dataset.scroll ? spy === a.dataset.scroll
      : a.dataset.nav === key ? !(key === 'home' && spy) : (a.dataset.nav === 'results' && ['details', 'shelf', 'reserve'].includes(key));
    a.classList.toggle('active', on); on ? a.setAttribute('aria-current', a.dataset.scroll ? 'location' : 'page') : a.removeAttribute('aria-current');
  });
}
let spyTick = false;
const onScroll = () => { if (spyTick) return; spyTick = true; requestAnimationFrame(() => { spyTick = false; updateNav(); }); };

function route() {
  const hash = location.hash, [, name = 'home', id] = hash.split('/'); const key = ROUTES[name] ? name : 'home';
  if (PROTECTED.includes(key) && !user()) { S.next = hash; location.replace('#/login'); return; }
  if (key === 'login' && user()) { const to = S.next || '#/home'; S.next = null; location.replace(to); return; }
  S.route = key;
  $$('.screen').forEach(s => s.hidden = s.id !== 's-' + key);
  ROUTES[key](id);
  renderAuthNav(); updateCount();
  const sec = $('#s-' + key); document.title = `${sec.dataset.title} · RIM Library Book Finder`;
  const oc = bootstrap.Offcanvas.getInstance($('#navMenu')); if (oc) oc.hide();
  window.scrollTo(0, 0); updateNav(); const h = $('h1', sec); if (h) h.focus({preventScroll: true});
}

/* ---------- Events ---------- */
function init() {
  fillFilters(); updateCount();
  const heroForm = $('#heroForm'), resForm = $('#resForm');
  attachSuggest($('#heroInput'), $('#heroSuggest'), heroForm); attachSuggest($('#resInput'), $('#resSuggest'), resForm);
  heroForm.addEventListener('submit', e => { e.preventDefault(); runSearch($('#heroInput').value); });
  resForm.addEventListener('submit', e => { e.preventDefault(); runSearch($('#resInput').value); });
  $('#navBrowse').addEventListener('click', () => { S.crit = emptyCrit(); S.page = 1; });
  [['fSubject','cat'],['fAuthor','authorSel'],['fYear','year'],['fAvail','avail'],['fType','type']].forEach(([id, k]) => $('#' + id).addEventListener('change', e => { S.crit[k] = e.target.value; S.page = 1; renderResults(); }));
  $('#sortSel').addEventListener('change', e => { S.sort = e.target.value; S.page = 1; renderResults(); });
  $('#clearFilters').addEventListener('click', () => { const q = S.crit.q; S.crit = emptyCrit(); S.crit.q = q; S.page = 1; renderResults(); toast('Filters cleared.'); });
  $('#resPager').addEventListener('click', e => { const p = e.target.closest('[data-page]'); if (p) { S.page = Number(p.dataset.page); renderResults(); $('#resSummary').scrollIntoView({behavior: 'smooth'}); } });

  // Advanced search
  $('#advSuggest').innerHTML = [['Marketing by Kotler', {author:'Kotler', cat:'Marketing'}], ['Available finance books', {cat:'Finance', avail:'available'}], ['Research 2018 or later', {subject:'research', year:'2015-2019'}], ['ISBN 9780134', {isbn:'9780134'}]].map((x, i) => `<button type="button" class="chip chip-dark" data-adv="${i}">${x[0]}</button>`).join('');
  const advPresets = [{aAuthor:'Kotler', aCat:'Marketing'}, {aCat:'Finance', aAvail:'available'}, {aSubject:'research', aYear:'2015-2019'}, {aIsbn:'9780134'}];
  $('#advSuggest').addEventListener('click', e => { const b = e.target.closest('[data-adv]'); if (!b) return; $('#advForm').reset(); Object.entries(advPresets[b.dataset.adv]).forEach(([k, v]) => $('#' + k).value = v); });
  $('#advForm').addEventListener('submit', e => {
    e.preventDefault(); const v = id => $('#' + id).value.trim(), c = emptyCrit();
    Object.assign(c, {title: v('aTitle'), author: v('aAuthor'), subject: v('aSubject'), isbn: v('aIsbn'), keywords: v('aKeywords'), cat: v('aCat'), avail: v('aAvail'), year: v('aYear')});
    if (c.isbn && !/^[\d\s-]{3,}$/.test(c.isbn)) { toast('ISBN can only contain numbers and hyphens.', true); $('#aIsbn').focus(); return; }
    S.crit = c; S.page = 1; location.hash = '#/results'; if (location.hash === '#/results') renderResults();
  });
  $('#advReset').addEventListener('click', () => toast('Search form reset.'));

  $('#reserveForm').addEventListener('submit', submitReservation);
  FIELDS.forEach(f => $('#' + f).addEventListener('input', () => $('#' + f).classList.remove('is-invalid')));

  // Accounts and profile
  $('#loginForm').addEventListener('submit', submitLogin); $('#registerForm').addEventListener('submit', submitRegister);
  $('#profileForm').addEventListener('submit', submitProfile); $('#passForm').addEventListener('submit', submitPassword);
  ['lSid', 'lPass', 'gName', 'gSid', 'gEmail', 'gPhone', 'gPass', 'gPass2', 'pName', 'pEmail', 'pPhone', 'cOld', 'cNew', 'cNew2'].forEach(f => $('#' + f).addEventListener('input', () => $('#' + f).classList.remove('is-invalid')));
  document.addEventListener('click', e => {
    if (e.target.closest('[data-logout]')) logout();
    const pw = e.target.closest('[data-showpw]'); if (pw) { const inp = $('#' + pw.dataset.showpw), show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; pw.setAttribute('aria-pressed', String(show)); pw.querySelector('i').className = 'bi bi-' + (show ? 'eye-slash' : 'eye'); pw.setAttribute('aria-label', (show ? 'Hide' : 'Show') + ' password'); }
  });
  // Bootstrap cancels navigation on links that also dismiss a modal, so follow them ourselves
  $('#successModal').addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (a) location.hash = a.getAttribute('href'); });
  window.addEventListener('scroll', onScroll, {passive: true}); window.addEventListener('resize', onScroll);

  // Global delegated actions
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'); if (q) { $('#heroInput').value = q.dataset.q; runSearch(q.dataset.q); return; }
    const cat = e.target.closest('[data-cat]'); if (cat) { S.crit = emptyCrit(); S.crit.cat = cat.dataset.cat; S.page = 1; location.hash = '#/results'; if (location.hash === '#/results') renderResults(); return; }
    const sc = e.target.closest('[data-scroll]'); if (sc) { const go = () => document.getElementById(sc.dataset.scroll).scrollIntoView({behavior: 'smooth'}); const oc = bootstrap.Offcanvas.getInstance($('#navMenu')); if (oc) oc.hide(); if (location.hash && location.hash !== '#/home') { location.hash = '#/home'; setTimeout(go, 150); } else go(); return; }
    if (e.target.closest('[data-act="clear"]')) { S.crit = emptyCrit(); S.page = 1; }
    const v = e.target.closest('[data-view]'); if (v) showDetail(v.dataset.view);
    const c = e.target.closest('[data-cancel]'); if (c) { S.cancelId = c.dataset.cancel; const r = reservations().find(x => x.id === S.cancelId), b = getBook(r.bookId); $('#cancelText').innerHTML = `Cancel reservation <strong>${r.id}</strong> for “${esc(b.title)}”?`; bootstrap.Modal.getOrCreateInstance($('#cancelModal')).show(); }
  });
  $('#confirmCancel').addEventListener('click', () => {
    const all = reservations(), r = all.find(x => x.id === S.cancelId); if (!r) return;
    r.cancelled = true; save(KEY, all); bootstrap.Modal.getInstance($('#cancelModal')).hide(); updateCount(); renderMy();
    $('#myBody').insertAdjacentHTML('afterbegin', `<div class="alert alert-success d-flex align-items-center" role="alert"><i class="bi bi-check-circle-fill me-2"></i><div>Reservation ${r.id} was cancelled. <a class="alert-link" href="#/results">Browse books</a> to reserve another.</div></div>`);
    toast('Reservation cancelled.');
  });
  // Refresh statuses while viewing My Reservations
  setInterval(() => { if (location.hash === '#/my' && !document.querySelector('.modal.show')) { const keep = $('#myBody .alert'); if (!keep && myReservations().length) renderMy(); } }, 15000);
  window.addEventListener('hashchange', route); route();
}
function showDetail(id) {
  const r = reservations().find(x => x.id === id), b = getBook(r.bookId);
  $('#detailModalBody').innerHTML = `<div class="d-flex gap-3 mb-3"><img src="${b.cover}" alt="Cover of ${esc(b.title)}" style="width:90px;border-radius:.4rem;aspect-ratio:3/4;object-fit:cover"><div><strong>${esc(b.title)}</strong><p class="meta mb-1">${esc(b.author)}</p>${resBadge(r)}</div></div>
  <dl class="row mb-0 small"><dt class="col-5">Reservation ID</dt><dd class="col-7">${r.id}</dd><dt class="col-5">Student</dt><dd class="col-7">${esc(r.name)} (${esc(r.sid)})</dd><dt class="col-5">Email</dt><dd class="col-7">${esc(r.email)}</dd><dt class="col-5">Contact</dt><dd class="col-7">${esc(r.phone)}</dd><dt class="col-5">Reserved on</dt><dd class="col-7">${fmtDate(r.reserved)}</dd><dt class="col-5">Collection date</dt><dd class="col-7">${fmtDate(r.collect)}</dd><dt class="col-5">Shelf</dt><dd class="col-7">${b.floor}, ${b.section}, ${b.shelf}</dd></dl>`;
  bootstrap.Modal.getOrCreateInstance($('#detailModal')).show();
}
document.addEventListener('DOMContentLoaded', init);
})();

/* test */
