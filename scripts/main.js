
//loading the options the user will select from
let genderElem = document.getElementById('Gender');
const genderOpt = ['Male', 'Female'];
genderOpt.forEach(function(opt){
    let optElem = document.createElement('option');
    optElem.textContent = opt;
    genderElem.appendChild(optElem);
})

let nationalityElem = document.getElementById('Nationality');
const countryList = [
	"Afghanistan",
	"Albania",
	"Algeria",
	"American Samoa",
	"Andorra",
	"Angola",
	"Anguilla",
	"Antarctica",
	"Antigua and Barbuda",
	"Argentina",
	"Armenia",
	"Aruba",
	"Australia",
	"Austria",
	"Azerbaijan",
	"Bahamas (the)",
	"Bahrain",
	"Bangladesh",
	"Barbados",
	"Belarus",
	"Belgium",
	"Belize",
	"Benin",
	"Bermuda",
	"Bhutan",
	"Bolivia (Plurinational State of)",
	"Bonaire, Sint Eustatius and Saba",
	"Bosnia and Herzegovina",
	"Botswana",
	"Bouvet Island",
	"Brazil",
	"British Indian Ocean Territory (the)",
	"Brunei Darussalam",
	"Bulgaria",
	"Burkina Faso",
	"Burundi",
	"Cabo Verde",
	"Cambodia",
	"Cameroon",
	"Canada",
	"Cayman Islands (the)",
	"Central African Republic (the)",
	"Chad",
	"Chile",
	"China",
	"Christmas Island",
	"Cocos (Keeling) Islands (the)",
	"Colombia",
	"Comoros (the)",
	"Congo (the Democratic Republic of the)",
	"Congo (the)",
	"Cook Islands (the)",
	"Costa Rica",
	"Croatia",
	"Cuba",
	"Curaçao",
	"Cyprus",
	"Czechia",
	"Côte d'Ivoire",
	"Denmark",
	"Djibouti",
	"Dominica",
	"Dominican Republic (the)",
	"Ecuador",
	"Egypt",
	"El Salvador",
	"Equatorial Guinea",
	"Eritrea",
	"Estonia",
	"Eswatini",
	"Ethiopia",
	"Falkland Islands (the) [Malvinas]",
	"Faroe Islands (the)",
	"Fiji",
	"Finland",
	"France",
	"French Guiana",
	"French Polynesia",
	"French Southern Territories (the)",
	"Gabon",
	"Gambia (the)",
	"Georgia",
	"Germany",
	"Ghana",
	"Gibraltar",
	"Greece",
	"Greenland",
	"Grenada",
	"Guadeloupe",
	"Guam",
	"Guatemala",
	"Guernsey",
	"Guinea",
	"Guinea-Bissau",
	"Guyana",
	"Haiti",
	"Heard Island and McDonald Islands",
	"Holy See (the)",
	"Honduras",
	"Hong Kong",
	"Hungary",
	"Iceland",
	"India",
	"Indonesia",
	"Iran (Islamic Republic of)",
	"Iraq",
	"Ireland",
	"Isle of Man",
	"Israel",
	"Italy",
	"Jamaica",
	"Japan",
	"Jersey",
	"Jordan",
	"Kazakhstan",
	"Kenya",
	"Kiribati",
	"Korea (the Democratic People's Republic of)",
	"Korea (the Republic of)",
	"Kuwait",
	"Kyrgyzstan",
	"Lao People's Democratic Republic (the)",
	"Latvia",
	"Lebanon",
	"Lesotho",
	"Liberia",
	"Libya",
	"Liechtenstein",
	"Lithuania",
	"Luxembourg",
	"Macao",
	"Madagascar",
	"Malawi",
	"Malaysia",
	"Maldives",
	"Mali",
	"Malta",
	"Marshall Islands (the)",
	"Martinique",
	"Mauritania",
	"Mauritius",
	"Mayotte",
	"Mexico",
	"Micronesia (Federated States of)",
	"Moldova (the Republic of)",
	"Monaco",
	"Mongolia",
	"Montenegro",
	"Montserrat",
	"Morocco",
	"Mozambique",
	"Myanmar",
	"Namibia",
	"Nauru",
	"Nepal",
	"Netherlands (the)",
	"New Caledonia",
	"New Zealand",
	"Nicaragua",
	"Niger (the)",
	"Nigeria",
	"Niue",
	"Norfolk Island",
	"Northern Mariana Islands (the)",
	"Norway",
	"Oman",
	"Pakistan",
	"Palau",
	"Palestine, State of",
	"Panama",
	"Papua New Guinea",
	"Paraguay",
	"Peru",
	"Philippines (the)",
	"Pitcairn",
	"Poland",
	"Portugal",
	"Puerto Rico",
	"Qatar",
	"Republic of North Macedonia",
	"Romania",
	"Russian Federation (the)",
	"Rwanda",
	"Réunion",
	"Saint Barthélemy",
	"Saint Helena, Ascension and Tristan da Cunha",
	"Saint Kitts and Nevis",
	"Saint Lucia",
	"Saint Martin (French part)",
	"Saint Pierre and Miquelon",
	"Saint Vincent and the Grenadines",
	"Samoa",
	"San Marino",
	"Sao Tome and Principe",
	"Saudi Arabia",
	"Senegal",
	"Serbia",
	"Seychelles",
	"Sierra Leone",
	"Singapore",
	"Sint Maarten (Dutch part)",
	"Slovakia",
	"Slovenia",
	"Solomon Islands",
	"Somalia",
	"South Africa",
	"South Georgia and the South Sandwich Islands",
	"South Sudan",
	"Spain",
	"Sri Lanka",
	"Sudan (the)",
	"Suriname",
	"Svalbard and Jan Mayen",
	"Sweden",
	"Switzerland",
	"Syrian Arab Republic",
	"Taiwan",
	"Tajikistan",
	"Tanzania, United Republic of",
	"Thailand",
	"Timor-Leste",
	"Togo",
	"Tokelau",
	"Tonga",
	"Trinidad and Tobago",
	"Tunisia",
	"Turkey",
	"Turkmenistan",
	"Turks and Caicos Islands (the)",
	"Tuvalu",
	"Uganda",
	"Ukraine",
	"United Arab Emirates (the)",
	"United Kingdom of Great Britain and Northern Ireland (the)",
	"United States Minor Outlying Islands (the)",
	"United States of America (the)",
	"Uruguay",
	"Uzbekistan",
	"Vanuatu",
	"Venezuela (Bolivarian Republic of)",
	"Viet Nam",
	"Virgin Islands (British)",
	"Virgin Islands (U.S.)",
	"Wallis and Futuna",
	"Western Sahara",
	"Yemen",
	"Zambia",
	"Zimbabwe",
	"Åland Islands"
];
countryList.forEach(function(country){
    let optCountry = document.createElement('option');
    optCountry.textContent = country;
    nationalityElem.appendChild(optCountry);
});

document.personsDetailForm.addEventListener("input", function() {
    document.getElementById('id_card').classList.remove("show");
});

// setting the max date to be 18 years
let birthDated = document.getElementById('birthDated');

//today's date
let today = new Date();

//convert to YYYY-MM-DD format
function formatDate(date) {
	let year = date.getFullYear();
	let month = String(date.getMonth() + 1).padStart(2,"0");
	let day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}
//subtracting 18 years for the maximum
let maxDate = new Date();
maxDate.setFullYear(today.getFullYear() - 18);
birthDated.setAttribute('max', formatDate(maxDate));

//subtracting 120 years for the minimum
let minDate = new Date();
minDate.setFullYear(today.getFullYear() - 120);
birthDated.setAttribute('min', formatDate(minDate));

//setting up the storage
let database = JSON.parse(localStorage.getItem('database')) || [];
const history = document.getElementById('history');
console.log(history)

//loading the database
// if (localStorage.getItem("database")) {
// 	database = JSON.parse(localStorage.getItem("database"));
// }

//showing the database
function loadHistory() {
	if (database.length === 0) {
		//just flexing muscles with these
		history.textContent = "NO HISTORY"
		history.style.display = 'flex';
		history.style.justifyContent = 'center';
		history.style.alignItems = 'center';
		history.style.fontSize = '40px';
		history.style.color = 'red';
		history.style.height = '20rem'
		history.style.marginTop = '5rem'
	} else {
		database.forEach(function(item) {
			//cont'd
			history.style.marginTop = '5rem'
			let container = document.createElement('div');
			container.setAttribute('class', 'holder');
			container.textContent = item.name;
			history.appendChild(container)
			container.addEventListener('click', function() {
				// console.log(item);
				historyCardView(item);				
			})
		})
	}
}

loadHistory();

//view past records
function historyCardView(obj) {
	// console.log(obj)
	let profile_pic = document.getElementById('img_holder');
	let cname = document.getElementById('c_name');
	let c_address = document.getElementById('c_address');
	let c_country = document.getElementById("c_country");
	let c_gender = document.getElementById('c_gender');
	let c_dob = document.getElementById('c_dob');

	profile_pic.style.backgroundImage = `url(${obj.pictureUrl})`;
	cname.textContent = obj.name;
	c_address.textContent = obj.address;
	c_country.textContent = obj.country;
	c_gender.textContent = obj.gender;
	c_dob.textContent = obj.dob;

	QRCode.toCanvas(document.getElementById('qrcodeGen'), Object.values(obj).join(''), function (error) {
		if (error) console.error(error)
			else console.log('QR code generated!')
	});

	//Show the ID card
	let idCard = document.getElementById('id_card');
	idCard.classList.add("show");

	// console.log(profile_pic)
};

//third time rewriting the function  and this time with the help of chatgpt
//broke down the 2nd generation validateInput code into 2 parts
//part 1
function validateInput(input, pattern, message){
	// create the error message element if not exists
	let errorMsg = document.createElement('small');
	errorMsg.style.color = 'red';
	errorMsg.style.display = 'none';
	input.insertAdjacentElement('afterend', errorMsg);

	// store the rules directly on the input element
	input.validationPattern = pattern;
	input.customMessage = message;
	input.errorMsgElem = errorMsg;

	// live validation
	input.addEventListener('input', function(){
		checkInput(input); // reuse function below
	});
}

//part 2
function checkInput(input) {
	if (!input.validationPattern.test(input.value)) {
		input.style.border = '1px solid red';
		input.errorMsgElem.textContent = input.customMessage;
		input.errorMsgElem.style.display = 'block';
		return false;
	} else {
		input.style.border = '1px solid black';
		input.errorMsgElem.textContent = "";
		input.errorMsgElem.style.display = 'none';
		return true;
	}
}

//setting up input with rules
let fName = document.getElementById('fName');
let lName = document.getElementById('lName');
let phoneNo = document.getElementById('phoneNo');
let picUrl = document.getElementById('picUrl');
let addres =document.getElementById('addres');

// patterns
const namePattern = /^[A-Za-z]{2,30}$/;
const phonePattern = /^0[0-9]{10}$/;
const urlPattern = /^(https?:\/\/)[^\s]+$/;
const addressPattern = /^[A-Za-z0-9\s,.-]{1,30}$/;

// apply validations
validateInput(fName, namePattern, "Name must contain only letters and be at least 2 characters long");
validateInput(lName, namePattern, "Name must contain only letters and be at least 2 characters long");
validateInput(phoneNo, phonePattern, "Phone number must be 11 digits and start with 0");
validateInput(picUrl, urlPattern, "Must be a valid URL starting with http:// or https://");
validateInput(addres, addressPattern, "Address can only be 1-30 characters (letters, numbers, spaces, , . -)")

//function for form validation
function validateData(e) {
	e.preventDefault();
	//getting all the input fields in the html
	let firstName = document.personsDetailForm.firstName.value;
	let lastName = document.personsDetailForm.lastName.value;
	let gender = document.personsDetailForm.gender.value;
	let country = document.personsDetailForm.nationality.value;
	let birthDate = document.personsDetailForm.birthDate.value;
	let address = document.personsDetailForm.address.value;
	let phoneNum = document.personsDetailForm.phoneNumber.value;
	let pictureUrl = document.personsDetailForm.pictureUrl.value;
	
	let allvalid = true;

	[fName, lName, phoneNo, picUrl, addres].forEach(function(input){
		let valid = checkInput(input);
		if(!valid){
			allvalid = false;
		}
	});

	//validate the date
	let min = new Date(birthDated.min);
	let max = new Date(birthDated.max);

	if (birthDate === '' || birthDate < min || birthDate > max) {
		birthDated.style.border = '1px solid red';

		//creating an error message next to it
		let errorMsg = birthDated.nextElementSibling;
		if (!errorMsg || errorMsg.tagName.toLowerCase() !== 'small') {
			errorMsg = document.createElement('small');
			errorMsg.style.color = 'red';
			birthDated.insertAdjacentElement('afterend', errorMsg);
		}

		errorMsg.textContent = `Birthdate must be between ${min} and ${max}`;
		errorMsg.style.display = "block";

		allvalid = false;
	}


	if (!allvalid) {
		alert("Please fix the highlighted fields before submitting.");
		return;
	}

	//setting the values in the card
	let profile_pic = document.getElementById('img_holder');
	profile_pic.style.backgroundImage = `url(${pictureUrl})`;
	let cname = document.getElementById('c_name');
	cname.textContent = `${firstName.toUpperCase()} ${lastName.toUpperCase()}`;

	let c_address = document.getElementById('c_address');
	c_address.textContent = `${address}`

	let c_country = document.getElementById("c_country");
	c_country.textContent = `${country}`;

	let c_gender = document.getElementById('c_gender');
	c_gender.textContent = `${gender.toUpperCase()}`;

	let c_dob = document.getElementById('c_dob');
	c_dob.textContent = `${birthDate}`;

	//Show the ID card
	let idCard = document.getElementById('id_card');
	idCard.classList.add("show");

	//creating the object to store the values
	const objItem = {
		name: cname.textContent,
		address,
		gender,
		dob: birthDate,
		country,
		phoneNum,
		pictureUrl,
	}

	//save it inside the database
	database.push(objItem);

	//save the data inside local storage
	localStorage.setItem('database', JSON.stringify(database))
	// console.log(database);
	// console.log(Object.values(objItem));

	// Generate QR code inside the canvas with id 'qrcode'
	QRCode.toCanvas(document.getElementById('qrcodeGen'), Object.values(objItem).join(''), function (error) {
		if (error) console.error(error)
			else console.log('QR code generated!')
	});

	resetForm();
}

function resetForm() {
	//reset form values
	document.personsDetailForm.reset();

	// reset borders + errors
    [fName, lName, phoneNo, picUrl, addres, birthInput].forEach(function(input) {
        input.style.border = "1px solid black";

        if (input.errorMsgElem) {
            input.errorMsgElem.style.display = "none";
            input.errorMsgElem.textContent = "";
        }
	});
}

// //using a function instead
// function validateInput(input, pattern, message){
// 	//crete the error message element
// 	let errorMsg = document.createElement('small');
// 	errorMsg.style.color = 'red';
// 	errorMsg.style.display = 'none';
// 	input.insertAdjacentElement('afterend', errorMsg);

// 	input.addEventListener('input', function(){
// 		if (!pattern.test(input.value) && input.value.length > 0) {
// 			input.style.border = '1px solid red';
// 			errorMsg.textContent = message;
// 			errorMsg.style.display = 'block';
// 			return false;
// 		} else {
// 			input.style.border = '1px solid black';
// 			errorMsg.textContent = "";
// 			errorMsg.style.display = 'none';
// 			return true;
// 		}
// 	});
// }

// //the longer method starts here
// let flname = document.querySelectorAll('#fName, #lName, #phoneNo, #picUrl');
// for (let i = 0; i < flname.length; i++) {
// 	let inputItem = flname[i];
// 	// console.log(inputItem.id)

// 	//setting up error message
// 	let errorMsg = document.createElement('small');
// 	errorMsg.style.color = 'red';
// 	errorMsg.style.display = 'none';

// 	//placing it at the end of the input tag for each fName and lName
// 	inputItem.insertAdjacentElement('afterend', errorMsg);

// 	inputItem.addEventListener('input', function(){
// 		const pattern = /^[A-Za-z]+$/;
// 		const phonePattern = /^0[0-9]{10}$/;
// 		const urlPattern = /^(https?:\/\/)[^\s]+$/;

// 		let isValid = true;
// 		let message = "";
		

// 		if(inputItem.id === 'fName' || inputItem.id === 'lName'){
// 			if (!pattern.test(inputItem.value) && inputItem.value.length > 0) {
// 				isValid = false;
// 				message = 'Name must contain only letters and be at least 2 characters long';
// 			} 
// 		} else if (inputItem.id === 'phoneNo'){
// 			if (!phonePattern.test(inputItem.value) && inputItem.value.length > 0) {
// 				isValid = false;
// 				message = "Phone number must be 11 digits and start with 0";
// 			}
// 		} else if (inputItem.id === 'picUrl') {
// 			if (!urlPattern.test(inputItem.value) && inputItem.value.length > 0) {
// 				isValid = false;
// 				message = "Must be a valid URL starting with http:// or https://";
// 			}
// 		} 
		
// 		if (!isValid){
// 			inputItem.style.border = '1px solid red';
// 			errorMsg.textContent = message;
// 			errorMsg.style.display = 'block';
// 		}else {
// 			inputItem.style.border = '1px solid black';
// 			errorMsg.textContent = "";
// 			errorMsg.style.display = "none";
// 			}
// 		}
// 	);
// }


