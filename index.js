
const createElements = (synonyms) => {
  const htmlElements = synonyms.map((synonym) => `
        <ul class="menu menu-horizontal px-1 space-x-4">
          <li>
            <a href="" class="btn bg-[#EDF7FF] border border-[#D7E4EF]">
              ${synonym}
            </a>
          </li>
        </ul>
  `);

  const result = synonyms.length > 0 ? htmlElements.join(' ') : '';
  return result;
}

const manageSpinner = (status) => {
    const spinner = document.getElementById('spinner')
    const wordContainer = document.getElementById('word-container')
    if(status==true) {
        spinner.classList.remove('hidden')
        wordContainer.classList.add('hidden')
    } else {
        wordContainer.classList.remove('hidden')
        spinner.classList.add('hidden')
    }
}

const loadLessons= () => {
    fetch('https://openapi.programming-hero.com/api/levels/all').then(res => res.json())
    .then(json => displayLesson(json.data))
};

const removeActiveClass = () => {
    const allLevelBtn = document.querySelectorAll('.level-btn')
    allLevelBtn.forEach(levelBtn => levelBtn.classList.remove('active'))
}

const loadLevelWord = (id)=> {
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url).then(res => res.json())
    .then(obj => {
        const clickBtn = document.getElementById(`btn-level-${id}`)
        removeActiveClass()
        clickBtn.classList.add('active')
        displayLevelWord(obj.data)
    })
}

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const res = await fetch(url)
    const details = await res.json()
    displayWordDetails(details.data)
}

const displayWordDetails = (details)  => {
    console.log(details)
    const wordModal = document.getElementById('word_modal')
    const detailsContainer = document.getElementById('details-container')
    detailsContainer.innerHTML = `
        <h2 class="text-2xl font-bold">
            ${details.word} (<i class="fa-solid fa-microphone-lines"></i>
            :${details.pronunciation})
          </h2>
          <div>
            <h2 class="text-2xl font-bold">Meaning</h2>
            <p>${details.meaning}</p>
          </div>
          <div>
            <h2 class="text-2xl font-bold">Example</h2>
            <p>${details.sentence}</p>
          </div>
          <div>
            ${details.synonyms.length>0 ? `<h2 class="text-2xl font-bold">সমার্থক শব্দ গুলো</h2>` : ''}
            ${createElements(details.synonyms)}
          </div>
    `
    plantModal.showModal()
}

const displayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = "";

    if(words.length===0) {
        wordContainer.innerHTML = `<div class="text-center col-span-full font-bangla">
        <img
          src="assets/alert-error.png"
          alt="lesson not found"
          class="mx-auto"
        />
        <p class="text-base font-medium text-gray-600 mb-3">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <p class="text-4xl font-bold">নেক্সট Lesson এ যান</p>
      </div>`
      manageSpinner(false)
      return
    }

    words.forEach(wordObj => {
        const card = document.createElement('div');
        card.innerHTML = ` <div
        class="bg-white rounded-xl shadow-sm text-center px-5 py-10 space-y-4 h-full"
      >
        <h2 class="font-bold text-2xl">${wordObj.word ? wordObj.word : 'শব্দ পাওয়া যায়নি'}</h2>
        <p class="font-semibold">Meaning / Pronounciation</p>
        <h2 class="font-medium font-bangla text-2xl text-[#18181B]">
          "${wordObj.meaning ? wordObj.meaning : 'অর্থ পাওয়া যায়নি'} / ${wordObj.
        pronunciation ? wordObj.pronunciation : 'Pronounciation পাওয়া যায়নি'
        }"
        </h2>
        <div class="flex justify-between items-center">
          <button onClick="loadWordDetail(${wordObj.id})" class="btn bg-[#1A91FF1A] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-circle-info text-[#374957]"></i>
          </button>
          <button class="btn bg-[#1A91FF1A] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high text-[#374957]"></i>
          </button>
        </div>
      </div>`
        wordContainer.append(card)
    })
    manageSpinner(false)
}

const displayLesson = (lessons) => {
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = "";

    lessons.forEach(lesson => {
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `<button id='btn-level-${lesson.level_no}' onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary level-btn"><i class="fa-solid fa-book-open"></i>Lesson -${lesson.level_no}</button>`
        levelContainer.append(btnDiv)
    });
}

loadLessons();

document.getElementById('btn-search').addEventListener('click', () => {

  removeActiveClass()
  const searchValue = document.getElementById('input-search').value.toLowerCase().trim();
  manageSpinner(true)
  fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then((dataObj) => {
      const allWords = dataObj.data;

      // filter safely, assuming each item has a 'word' property
      const filteredWords = allWords.filter(item => item.word.toLowerCase().includes(searchValue)
      );

      displayLevelWord(filteredWords);
      manageSpinner(false)
    });
});

