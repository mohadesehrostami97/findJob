import './style.css'

const jobs = [
  {
    id: 1,
    title: "استخدام برنامه‌نویس React",
    company: "تراشه هوشمند نوین",
    city: "تهران",
    salary: 35_000_000,
    isRemote: true,
  },
  {
    id: 2,
    title: "برنامه‌نویس ReactJs (شیراز)",
    company: "چادکو | Chadco",
    city: "شیراز",
    salary: "توافقی",
    isRemote: false,
  },
  {
    id: 3,
    title: "برنامه‌نویس ReactJs(قزوین)",
    company: "فراگستر | Faragostar",
    city: "قزوین",
    salary: 31_000_000,
    isRemote: false,
  },
  {
    id: 4,
    title: "برنامه‌نویس ReactJs (یزد)",
    company: "ایرانیان پوشش",
    city: "یزد",
    salary: "توافقی",
    isRemote: false,
  },
  {
    id: 5,
    title: "React Native Developer",
    company: "پنکو | Panco",
    city: "تهران",
    salary: 18_000_000,
    isRemote: false,
  },
  {
    id: 6,
    title: "React.js Developer",
    company: "پنکو | Panco",
    city: "تهران",
    salary: 29_000_000,
    isRemote: false,
  },
  {
    id: 7,
    title: "برنامه‌نویس فرانت اند (Next-JS)",
    company: "دابز | Dubz",
    city: "تهران",
    salary: 4_000_000,
    isRemote: true,
  },
  {
    id: 8,
    title: "Senior Full-Stack Developer (Js)",
    company: "توسعه و فناوری آوید",
    city: "تهران",
    salary: "توافقی",
    isRemote: false,
  },
  {
    id: 9,
    title: "برنامه‌نویس Vue Js) Front-End)",
    company: "پیشگامان فن‌آوری هوداد",
    city: "تهران",
    salary: 32_000_000,
    isRemote: false,
  },
  {
    id: 10,
    title: "برنامه‌نویس (Full-Stack(Node JS",
    company: "تلمیس | Telmis",
    city: "مشهد",
    salary: "توافقی",
    isRemote: false,
  },
  {
    id: 11,
    title: "برنامه‌نویس بک اند (Nest.js-Node js-کرج)",
    company: "سیزپک | Sizpack",
    city: "کرج",
    salary: 28_000_000,
    isRemote: true,
  },
  {
    id: 12,
    title: "برنامه‌نویس ارشد Vue js) Front-End-مشهد)",
    company: "صنایع سنجش انرژی بهینه سازان توس",
    city: "مشهد",
    salary: "توافقی",
    isRemote: false,
  },
  {
    id: 13,
    title: "برنامه‌نویس Javascript",
    company: "هوشان کاوش برنا",
    city: "تبریز",
    salary: 22_000_000,
    isRemote: false,
  },
  {
    id: 14,
    title: "برنامه‌نویس React Js",
    company: "نوآوران بوم گستر امید",
    city: "تبریز",
    salary: "توافقی",
    isRemote: false,
  },
  {
    id: 15,
    title: "برنامه‌نویس (Full-Stack(Node JS",
    company: "المو | ELMO",
    city: "اصفهان",
    salary: 48_000_000,
    isRemote: false,
  },
  {
    id: 16,
    title: "Junior Front-end Developer (React)",
    company: "سحاب | Sahab",
    city: "تهران",
    salary: "توافقی",
    isRemote: true,
  },
];



const jobsContainer = document.querySelector(".jobs-container")
const workInput = document.querySelector("#work-input")
const cityInput = document.querySelector("#city-input")
const remoteOnlyCheckbox = document.querySelector("#remoteOnly-checkbox")
const priceRangeInput = document.querySelector("#price-range-input")
const priceRange = document.querySelector(".price-range")
const searchBtn = document.querySelector("#search-btn")


const filters = {}
let shownJobs = [...jobs]


const showJobs = ( ) => {
    jobsContainer.innerHTML = ""

    if(shownJobs.length){
        shownJobs.forEach((job)=>{
        jobsContainer.insertAdjacentHTML("beforeend",
              `
           <article class="job-card">
              <header>
                <p class="job-title">${job.title}</p>
                <p class="job-company">${job.company}</p>
              </header>
              <main class="job-content">
                <div>
                  <span>
                    <i class="fas fa-map-marker-alt"></i>
                  </span>
                  <span>${job.isRemote ? "ریموت" : "حضوری"}</span>
                </div>
                <div>
                  <span>
                    <!-- Salary Icon -->
                    <i class="fas fa-dollar-sign"></i>
                  </span>
                  <span class="job-salary"> ${
                    typeof job.salary === "string"
                      ? "توافقی"
                      : `${job.salary.toLocaleString()} تومان`
                  }  </span>
                </div>
                
              </main>
              <footer>
                <p class="work-time-status">تمام وقت</p>
                <p class="work-time-status">${job.city}</p>
              </footer>
          </article>
        `
        )

    })
    }else{
        jobsContainer.innerHTML = `
      <p class="font-Sans-Bold text-zinc-800 text-base">
            هیچ شغلی پیدا نشد :(
      </p>`;
    }

    
}

const setWorkFilter = () => {
    filters.work = workInput.value.trim()
}

const setCityFilter = () => {
    filters.city = cityInput.value.trim()
}

const setIsRemoteFilter = () => {
    filters.isRemote = remoteOnlyCheckbox.checked
}

const setMaxPriceFilter = (event) => {
    priceRange.innerHTML = (+event.target.value).toLocaleString()
    filters.maxPrice = event.target.value
}
console.log(filters);



const filtersHandler = () => {
    shownJobs = [...jobs]

    for(let filter in filters){
        switch(filter){
            case "work": {
                shownJobs = shownJobs.filter((job)=>job.title.toLowerCase().includes(filters["work"].toLowerCase()))
                break
            }

            case "city": {
                shownJobs = shownJobs.filter((job) =>job.city.toLowerCase().includes(filters["city"].toLowerCase()))
                break
            }
            case "isRemote" : {
                shownJobs = shownJobs.filter((job)=>job.isRemote)
                break
            }
            case "maxPrice" : {
                shownJobs = shownJobs.filter(job => {
                  if (typeof job.salary === "string") return true
                  return job.salary <= Number(filters.maxPrice)
                })
                break
            }
            default : {
                shownJobs = [...jobs]
            }
        }
    }

    showJobs()

}


workInput.addEventListener("keyup",setWorkFilter)
cityInput.addEventListener("keyup",setCityFilter)
remoteOnlyCheckbox.addEventListener("change",setIsRemoteFilter)
priceRangeInput.addEventListener("input",setMaxPriceFilter)
searchBtn.addEventListener("click",filtersHandler)
window.addEventListener("load",showJobs)
