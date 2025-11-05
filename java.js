// Resume Data Object
const resumeData = {
	summary: "นักออกแบบ UX ที่มีความคิดสร้างสรรค์และใส่ใจประสบการณ์ผู้ใช้ มีทักษะการสื่อสารและการทำงานเป็นทีม สามารถปรับตัวและเรียนรู้สิ่งใหม่ได้ดี",
	personal: {
		name: "ปาลิตา โสภูเขียว",
		email: "Palita.sopo@bumail.net",
		phone: "0821300556",
		birthYear: 2002
	},
	education: [
		{ degree: "ปริญญาตรี สาขาวิทยาการคอมพิวเตอร์", university: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี", year: 2566, gpa: 3.45 }
	],
	experience: [
		"UX Designer - บริษัท Degito Bangkok (2566-ปัจจุบัน)",
		"Intern UX/UI Designer - บริษัท SCB TechX (2565)",
		"Marketing Assistant - บริษัท Thai Digital (2564)"
	],
	skills: [
		"UX Design", "UI Prototyping (Figma, Adobe XD)", "Marketing Strategy", "Communication & Presentation", "HTML, CSS, JavaScript"
	],
	goal: "พัฒนาระบบในตรงความต้องการของผู้ใช้ และสร้างประสบการณ์ที่ดีที่สุดให้กับผู้ใช้",
	activities: [
		"อบรม UX Design - สมาคม UX Thailand (2565)",
		"สัมมนา Digital Marketing Trends - Bangkok (2566)",
		"กิจกรรมอาสา: สอนคอมพิวเตอร์พื้นฐานให้เยาวชน (2564)"
	],
	awards: [
		"โครงการออกแบบ UX สำหรับแอปพลิเคชันการเงิน - รางวัลยอดเยี่ยมจากสมาคม UX (2566)",
		"รางวัลรองชนะเลิศ Hackathon ด้าน Fintech (2565)",
		"ผลงานเว็บไซต์แนะนำการเงินสำหรับนักศึกษา"
	],
	languages: [
		"ภาษาไทย - ระดับความสามารถ: ดีมาก",
		"ภาษาอังกฤษ - ระดับความสามารถ: ปานกลาง",
		"ภาษาญี่ปุ่น - ระดับความสามารถ: พื้นฐาน"
	],
	references: [
		"ศุภณัฐ วีระกูล - UX Lead, Degito Bangkok - 0821300548",
		"อรณิชา พิทักษ์ - Marketing Manager, Thai Digital - 0812345678"
	]
};

function getAge(birthYear) {
	const currentYear = new Date().getFullYear();
	return currentYear - birthYear;
}

function renderResume() {
	const root = document.getElementById('resume-root');
	let html = '';
	html += `<section><h2>สรุปเกี่ยวกับตัวเอง</h2><p>${resumeData.summary}</p></section>`;
	html += `<section><h1>ประวัติส่วนตัว</h1>
		<p>ชื่อ: ${resumeData.personal.name}</p>
		<p>อีเมล: <a href='mailto:${resumeData.personal.email}'>${resumeData.personal.email}</a></p>
		<p>เบอร์โทรศัพท์: <a href='tel:${resumeData.personal.phone}'>${resumeData.personal.phone}</a></p>
		<p>อายุ: ${getAge(resumeData.personal.birthYear)} ปี</p>
	</section>`;
	html += `<section><h2>การศึกษา</h2><ul>`;
	resumeData.education.forEach(e => {
		html += `<li>ระดับ: ${e.degree}</li><li>สถาบัน: ${e.university}</li><li>ปีที่จบ: ${e.year}</li><li>เกรดเฉลี่ย: ${e.gpa}</li>`;
	});
	html += `</ul></section>`;
	html += `<section><h2>ประสบการณ์ทำงาน</h2><ul>`;
	resumeData.experience.forEach(exp => html += `<li>${exp}</li>`);
	html += `</ul></section>`;
	html += `<section><h2>ทักษะ</h2><ul>`;
	resumeData.skills.forEach(skill => html += `<li>${skill}</li>`);
	html += `</ul></section>`;
	html += `<section><h2>เป้าหมายในอาชีพ</h2><p>${resumeData.goal}</p></section>`;
	html += `<section><h2>กิจกรรม/อบรม/สัมมนา</h2><ul>`;
	resumeData.activities.forEach(act => html += `<li>${act}</li>`);
	html += `</ul></section>`;
	html += `<section><h2>ผลงาน/รางวัล</h2><ul>`;
	resumeData.awards.forEach(award => html += `<li>${award}</li>`);
	html += `</ul></section>`;
	html += `<section><h2>ภาษา</h2><ul>`;
	resumeData.languages.forEach(lang => html += `<li>${lang}</li>`);
	html += `</ul></section>`;
	html += `<section><h2>บุคคลอ้างอิง</h2><ul>`;
	resumeData.references.forEach(ref => html += `<li>${ref}</li>`);
	html += `</ul></section>`;
	root.innerHTML = html;
}

function switchLanguage(lang) {
	if(lang === 'en') {
		resumeData.summary = "Creative UX designer with strong teamwork and communication skills. Quick learner and adaptable.";
		resumeData.personal.name = "Palita Sophukiew";
		resumeData.personal.email = "Palita.sopo@bumail.net";
		resumeData.personal.phone = "0821300556";
		resumeData.education[0].degree = "Bachelor of Computer Science";
		resumeData.education[0].university = "King Mongkut's University of Technology Thonburi";
		resumeData.experience = [
			"UX Designer - Degito Bangkok (2023-present)",
			"Intern UX/UI Designer - SCB TechX (2022)",
			"Marketing Assistant - Thai Digital (2021)"
		];
		resumeData.skills = [
			"UX Design", "UI Prototyping (Figma, Adobe XD)", "Marketing Strategy", "Communication & Presentation", "HTML, CSS, JavaScript"
		];
		resumeData.goal = "Develop systems that meet user needs and create the best user experience.";
		resumeData.activities = [
			"UX Design Training - UX Thailand (2022)",
			"Digital Marketing Trends Seminar - Bangkok (2023)",
			"Volunteer: Basic Computer Teaching for Youth (2021)"
		];
		resumeData.awards = [
			"UX Design for Finance App - Best Design Award (2023)",
			"Fintech Hackathon Runner-up (2022)",
			"Student Finance Website Project"
		];
		resumeData.languages = [
			"Thai - Excellent",
			"English - Intermediate",
			"Japanese - Basic"
		];
		resumeData.references = [
			"Supanat Weerakul - UX Lead, Degito Bangkok - 0821300548",
			"Oranicha Pitak - Marketing Manager, Thai Digital - 0812345678"
		];
	} else {
		// กลับเป็นภาษาไทย
		resumeData.summary = "นักออกแบบ UX ที่มีความคิดสร้างสรรค์และใส่ใจประสบการณ์ผู้ใช้ มีทักษะการสื่อสารและการทำงานเป็นทีม สามารถปรับตัวและเรียนรู้สิ่งใหม่ได้ดี";
		resumeData.personal.name = "ปาลิตา โสภูเขียว";
		resumeData.personal.email = "Palita.sopo@bumail.net";
		resumeData.personal.phone = "0821300556";
		resumeData.education[0].degree = "ปริญญาตรี สาขาวิทยาการคอมพิวเตอร์";
		resumeData.education[0].university = "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี";
		resumeData.experience = [
			"UX Designer - บริษัท Degito Bangkok (2566-ปัจจุบัน)",
			"Intern UX/UI Designer - บริษัท SCB TechX (2565)",
			"Marketing Assistant - บริษัท Thai Digital (2564)"
		];
		resumeData.skills = [
			"UX Design", "UI Prototyping (Figma, Adobe XD)", "Marketing Strategy", "Communication & Presentation", "HTML, CSS, JavaScript"
		];
		resumeData.goal = "พัฒนาระบบในตรงความต้องการของผู้ใช้ และสร้างประสบการณ์ที่ดีที่สุดให้กับผู้ใช้";
		resumeData.activities = [
			"อบรม UX Design - สมาคม UX Thailand (2565)",
			"สัมมนา Digital Marketing Trends - Bangkok (2566)",
			"กิจกรรมอาสา: สอนคอมพิวเตอร์พื้นฐานให้เยาวชน (2564)"
		];
		resumeData.awards = [
			"โครงการออกแบบ UX สำหรับแอปพลิเคชันการเงิน - รางวัลยอดเยี่ยมจากสมาคม UX (2566)",
			"รางวัลรองชนะเลิศ Hackathon ด้าน Fintech (2565)",
			"ผลงานเว็บไซต์แนะนำการเงินสำหรับนักศึกษา"
		];
		resumeData.languages = [
			"ภาษาไทย - ระดับความสามารถ: ดีมาก",
			"ภาษาอังกฤษ - ระดับความสามารถ: ปานกลาง",
			"ภาษาญี่ปุ่น - ระดับความสามารถ: พื้นฐาน"
		];
		resumeData.references = [
			"ศุภณัฐ วีระกูล - UX Lead, Degito Bangkok - 0821300548",
			"อรณิชา พิทักษ์ - Marketing Manager, Thai Digital - 0812345678"
		];
	}
	renderResume();
}

window.onload = function() {
	renderResume();
	document.getElementById('lang-th').onclick = () => switchLanguage('th');
	document.getElementById('lang-en').onclick = () => switchLanguage('en');
}
