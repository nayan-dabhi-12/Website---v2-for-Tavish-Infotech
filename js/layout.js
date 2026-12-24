// Tavish Infotech: one header, one footer and one consultation form for every page.
// To add or rename a service in the menu, edit js/menu-data.js only.
(function () {
  var M = window.TAVISH_MENU, IC = window.TAVISH_ICONS, page = document.body.dataset.page;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function ic(n, c) { return '<svg class="' + (c || 'i') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }
  function cur(p) { return page === p ? ' is-cur' : ''; }
  var arrow = '<img src="images/arrow-ur-red.svg" alt="">';
  var quote = 'Get a Quote <span class="btn-ar">' + arrow + '</span>';

  // Every dropdown in the header uses this one design. Columns: intro | first list | second list | details | feature card.
  // The first item of each list is open by default; js/main.js switches them on hover.
  function mega(o) {
    var one = '', two = '', three = '', mob = '';
    o.data.forEach(function (t, i) {
      one += '<button type="button" class="mt' + (i ? '' : ' is-on') + '"><span class="mm-ic">' + ic(t.icon) + '</span>' + esc(t.name) + ic('chevron-right', 'i ar') + '</button>';
      two += '<div class="mm-p' + (i ? '' : ' is-on') + '">';
      mob += '<details name="' + o.id + '"><summary><span class="mm-ic">' + ic(t.icon) + '</span>' + esc(t.name) + '</summary>';
      t.services.forEach(function (s, k) {
        // items without a page of their own open the consultation form with the choice filled in
        var link = s.url ? 'href="' + s.url + '"' : 'href="#quote" data-quote data-service="' + esc(t.name + ': ' + s.name) + '"';
        two += '<a ' + link + ' class="ms' + (k ? '' : ' is-on') + '" data-s="' + i + '-' + k + '" style="--i:' + k + '"><span class="mm-ic">' + ic(s.icon) + '</span><span><b>' + esc(s.name) + '</b><small>' + esc(s.desc) + '</small></span></a>';
        mob += '<a ' + link + '>' + esc(s.name) + '<small>' + esc(s.desc) + '</small></a>';
        three += '<div class="mm-p ml' + (i || k ? '' : ' is-on') + '" data-s="' + i + '-' + k + '">';
        var n = 0;
        s.lines.forEach(function (g) {
          three += '<p class="ml-g" style="--i:' + (n++) + '">' + esc(g.group) + '</p>';
          g.items.forEach(function (x) { var u = x.url || (x.id && s.url + '#' + x.id); three += u ? '<a href="' + u + '" style="--i:' + (n++) + '">' + esc(x.name) + '</a>' : '<span class="li" style="--i:' + (n++) + '">' + esc(x.name) + '</span>'; });
        });
        three += '<a class="ml-all" ' + (s.url ? 'href="' + s.url + '#services"' : link) + ' style="--i:' + n + '">' + (s.total ? 'View all ' + s.total + ' service lines ' : 'Request profiles ') + arrow + '</a></div>';
      });
      two += '</div>'; mob += '</details>';
    });
    return '<li class="dd dd--mega"><button class="nav-it' + (o.page ? cur(o.page) : '') + '" aria-expanded="false">' + o.label + ' <img src="images/chev-w.svg" alt="" class="chev"></button>' +
      '<div class="mega"><div class="mega-b ' + o.id + '">' +
      '<div class="mega-i"><p class="ey"><img src="images/ey-dot.svg" alt="">' + o.eyebrow + '</p><h3>' + o.title + '</h3><p>' + o.text + '</p>' + o.more + '</div>' +
      '<div class="mm-c1"><p class="mm-ch">' + o.cols[0] + '</p>' + one + '</div>' +
      '<div class="mm-c2"><p class="mm-ch">' + o.cols[1] + '</p><div class="mm-stack mm-svc">' + two + '</div></div>' +
      '<div class="mm-c2"><p class="mm-ch">' + o.cols[2] + '</p><div class="mm-stack mm-line">' + three + '</div></div>' + o.card + '</div>' +
      '<div class="mega-ft"><span><img src="images/mm-clock-red.svg" alt="">' + o.foot[0] + '</span>' + o.foot[1] + '</div>' +
      '<div class="mob">' + mob + o.mobMore + '</div></div></li>';
  }
  var next = ' <img src="images/arrow-r-red.svg" alt="">';
  var services = mega({
    id: 'm-services', page: 'services', label: 'Services', data: M, cols: ['Technology', 'Services', 'Service line'],
    eyebrow: 'Our services', title: 'Oracle expertise, <em>end to end.</em>', text: 'From Oracle APEX and Fusion Cloud to AI, SAP and ERPNext — delivered by one Oracle Partner team.',
    more: '<a href="services.html" class="lnk">Explore all services ' + arrow + '</a>', mobMore: '<a href="services.html">Explore all services ↗</a>',
    card: '<a href="case-studies.html" class="mega-f"><span><img src="images/cs-gov.webp" alt=""></span><small>Case study</small><b>10+ integrated APEX apps for Madhya Pradesh Government</b><p>Delivered in 2 months across 15+ departments.</p><em>View case study ' + arrow + '</em></a>',
    foot: ['24/7 global support with a 2-hour response', '<a href="contact.html">Not sure where to start? Talk to an Oracle expert' + next + '</a>']
  });
  var hireQ = 'href="#quote" data-quote data-service="Hire tech talent"';
  var hire = mega({
    id: 'm-hire', label: 'Hire Tech Talent', data: window.TAVISH_HIRE, cols: ['Engagement model', 'Who you can hire', 'Skills & cover'],
    eyebrow: 'Hire talent', title: 'Senior engineers, <em>on your terms.</em>', text: 'Add Oracle, ERP, AI and cloud experts for a few hours, a fixed project or the long run.',
    more: '<a ' + hireQ + ' class="lnk">Hire now ' + arrow + '</a>', mobMore: '<a ' + hireQ + '>Hire now ↗</a>',
    card: '<a ' + hireQ + ' class="mega-f"><span><img src="images/stats-team.webp" alt=""></span><small>How it works</small><b>Profiles in 1–2 days, with a 2-week trial</b><p>Interview shortlisted developers before you decide.</p><em>Request profiles ' + arrow + '</em></a>',
    foot: ['Profiles in 1–2 days · 2-week trial', '<a href="contact.html">Not sure which model fits? Talk to an expert' + next + '</a>']
  });

  document.getElementById('site-header').outerHTML =
    '<div class="sprog" aria-hidden="true"></div><div class="mm-scrim" aria-hidden="true"></div>' +
    '<header class="hdr" id="top"><div class="hdr-bar">' +
    '<a href="index.html" class="logo" aria-label="Tavish Infotech home"><img src="images/logo-mark.svg" alt="" class="logo-mark"><img src="images/logo-text-w.svg" alt="Tavish Infotech" class="logo-text"></a>' +
    '<nav class="nav" aria-label="Main"><ul class="nav-list">' +
    services + hire +
    '<li><a href="case-studies.html" class="nav-it' + cur('cases') + '">Case Studies</a></li><li><a href="index.html#about" class="nav-it">About Us</a></li><li><a href="contact.html" class="nav-it' + cur('contact') + '">Contact</a></li></ul>' +
    '<div class="nav-m"><a href="#quote" data-quote class="btn btn--red nav-q">' + quote + '</a><p class="nav-ct"><a href="mailto:contact@tavishinfotech.com">contact@tavishinfotech.com</a><a href="tel:+917359789102">+91 73597 89102</a></p></div></nav>' +
    '<div class="hdr-act"><a href="tel:+917359789102" class="hdr-ph"><img src="images/phone-w.svg" alt="">+91 73597 89102</a><a href="#quote" data-quote class="btn btn--red btn--sm">' + quote + '</a></div>' +
    '<button class="nav-tg" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button></div></header>';

  // footer + consultation form
  document.addEventListener('DOMContentLoaded', footer);
  function footer() {
    var f = document.getElementById('site-footer'); if (!f) return;
    var opts = M.map(function (t) { return '<optgroup label="' + esc(t.name) + '">' + t.services.map(function (s) { return '<option>' + esc(s.name) + '</option>'; }).join('') + '</optgroup>'; }).join('');
    f.outerHTML = FOOT.replace('{{TECH}}', '<div>' + M[0].services.map(function (s) { return '<a href="' + s.url + '">' + esc(s.name) + '</a>'; }).join('') + '</div><div>' + M.slice(1).map(function (t) { return '<a href="services.html#' + t.id + '">' + esc(t.name) + '</a>'; }).join('') + '</div>') + MODAL.replace('{{OPT}}', opts);
  }
  var FOOT = "<footer class=\"ft\"><div class=\"wrap\"><div class=\"ft-top\"><div class=\"ft-brand\"><a href=\"index.html\" class=\"logo\"><img src=\"images/logo-mark.svg\" alt=\"\" class=\"logo-mark\"><img src=\"images/logo-text-w.svg\" alt=\"Tavish Infotech\" class=\"logo-text\"></a><h3>AI-Powered Oracle <em>Excellence.</em></h3><p>Tavish Infotech empowers businesses with cutting-edge Oracle solutions and digital transformation expertise — an Oracle Partner serving India, USA, Canada, Europe and UAE.</p><div class=\"ft-so\"><a href=\"https://www.facebook.com/profile.php?id=61581537221615\" target=\"_blank\" rel=\"noopener\" aria-label=\"Facebook\">f</a><a href=\"https://twitter.com/tavishinfotech\" target=\"_blank\" rel=\"noopener\" aria-label=\"X\"><img src=\"images/so-x.svg\" alt=\"\"></a><a href=\"https://www.instagram.com/tavish_infotech/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Instagram\"><img src=\"images/so-instagram.svg\" alt=\"\"></a><a href=\"https://www.linkedin.com/company/tavishinfotech\" target=\"_blank\" rel=\"noopener\" aria-label=\"LinkedIn\"><img src=\"images/so-linkedin.svg\" alt=\"\"></a></div></div><div class=\"ft-col\"><h4>Quick links</h4><a href=\"index.html\">Home</a><a href=\"index.html#about\">About Us</a><a href=\"services.html\">Services</a><a href=\"case-studies.html\">Case Studies</a><a href=\"contact.html\">Careers</a><a href=\"contact.html\">Contact Us</a></div><div class=\"ft-col ft-col--2\"><h4>Services</h4>{{TECH}}</div><div class=\"ft-col ft-col--ct\"><h4>Contact</h4><span><img src=\"images/pin-red.svg\" alt=\"\">Ahmedabad, India</span><a href=\"tel:+917359789102\"><img src=\"images/phone-red.svg\" alt=\"\">+91 73597 89102</a><a href=\"mailto:contact@tavishinfotech.com\"><img src=\"images/mail-red.svg\" alt=\"\">contact@tavishinfotech.com</a><span><img src=\"images/mm-clock-red.svg\" alt=\"\">24/7 support · 2-hour response</span></div></div><div class=\"ft-cert\"><span>Certified</span><i><img src=\"images/award-red.svg\" alt=\"\">Oracle Partner</i><i><img src=\"images/award-red.svg\" alt=\"\">CMMI Level 5</i><i><img src=\"images/award-red.svg\" alt=\"\">ISO 9001:2015</i><i><img src=\"images/award-red.svg\" alt=\"\">ISO/IEC 27701:2025</i><i><img src=\"images/award-red.svg\" alt=\"\">ISO 22301:2019</i><i><img src=\"images/award-red.svg\" alt=\"\">Government-Certified</i></div><div class=\"ft-bot\"><span>© 2026 Tavish Infotech. All rights reserved.</span><div><a href=\"https://www.tavishinfotech.com/privacy-policy\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a><a href=\"services.html\">All services</a><a href=\"#top\">Back to top ↑</a></div></div></div><p class=\"ft-word\" aria-hidden=\"true\">TAVISH</p></footer><a href=\"#top\" class=\"to-top\" aria-label=\"Back to top\"><svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/></svg></a>";
  var MODAL = "<div class=\"qm\" id=\"quote\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"qm-h\" hidden><div class=\"qm-bg\" data-qclose></div><form class=\"qm-card\" data-pform novalidate><button type=\"button\" class=\"qm-x\" data-qclose aria-label=\"Close\">×</button><div class=\"pf-body\"><h3 id=\"qm-h\" class=\"qm-h\">Book a free <em>consultation.</em></h3><p class=\"qm-p\">Tell us about your project. An expert replies within 2 hours.</p><div class=\"pf-row\"><label class=\"pf-f\"><span class=\"pf-l\">Full name</span><input name=\"name\" required placeholder=\"Your name\" autocomplete=\"name\"></label><label class=\"pf-f\"><span class=\"pf-l\">Work email</span><input type=\"email\" name=\"email\" required placeholder=\"name@company.com\" autocomplete=\"email\"></label></div><label class=\"pf-f\"><span class=\"pf-l\">Service</span><select name=\"service\" required><option value=\"\">Select a service</option>{{OPT}}<option>Hire Oracle developers</option><option>Something else</option></select></label><label class=\"pf-f\"><span class=\"pf-l\">Project details</span><textarea name=\"details\" rows=\"4\" placeholder=\"What do you need help with?\"></textarea></label><button type=\"submit\" class=\"btn btn--red pf-btn qm-send\"><span class=\"pf-lbl\">Send request</span><span class=\"btn-ar\"><img src=\"images/arrow-ur-red.svg\" alt=\"\"></span></button><p class=\"qm-note\">By sending, you agree to our Privacy Policy.</p></div><div class=\"pf-done\" role=\"status\"><span class=\"pf-ok\">✓</span><h3>Request sent — thank you!</h3><p>An expert will reply within 2 hours. Your first consultation is free.</p><button type=\"button\" class=\"lnk\" data-qclose>Close</button></div></form></div>";
})();
