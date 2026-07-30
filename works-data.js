const worksCases = [];

const worksItems = [
  {
    "id": 10001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/bitumovoz/1.avif",
    "alt": "Битумовоз: состояние до работ",
    "project": "Битумовоз",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Битумовоз",
      "1"
    ],
    "category": "bitumovoz",
    "categoryLabel": "Битумовоз"
  },
  {
    "id": 10002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/bitumovoz/2.avif",
    "alt": "Битумовоз: этап подготовки",
    "project": "Битумовоз",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Битумовоз",
      "2"
    ],
    "category": "bitumovoz",
    "categoryLabel": "Битумовоз"
  },
  {
    "id": 10003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/bitumovoz/3.avif",
    "alt": "Битумовоз: промежуточный контроль",
    "project": "Битумовоз",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Битумовоз",
      "3"
    ],
    "category": "bitumovoz",
    "categoryLabel": "Битумовоз"
  },
  {
    "id": 10004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/bitumovoz/4.avif",
    "alt": "Битумовоз: готовый результат",
    "project": "Битумовоз",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Битумовоз",
      "4"
    ],
    "category": "bitumovoz",
    "categoryLabel": "Битумовоз"
  },
  {
    "id": 10005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/bitumovoz/5.avif",
    "alt": "Битумовоз: состояние до работ",
    "project": "Битумовоз",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Битумовоз",
      "5"
    ],
    "category": "bitumovoz",
    "categoryLabel": "Битумовоз"
  },
  {
    "id": 10006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/bitumovoz/6.avif",
    "alt": "Битумовоз: этап подготовки",
    "project": "Битумовоз",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Битумовоз",
      "6"
    ],
    "category": "bitumovoz",
    "categoryLabel": "Битумовоз"
  },
  {
    "id": 20001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/vodnaya-tehnika/1.avif",
    "alt": "Водная техника: состояние до работ",
    "project": "Водная техника",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "1"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/vodnaya-tehnika/2.avif",
    "alt": "Водная техника: этап подготовки",
    "project": "Водная техника",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "2"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/vodnaya-tehnika/3.avif",
    "alt": "Водная техника: промежуточный контроль",
    "project": "Водная техника",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "3"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/vodnaya-tehnika/4.avif",
    "alt": "Водная техника: готовый результат",
    "project": "Водная техника",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "4"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/vodnaya-tehnika/5.avif",
    "alt": "Водная техника: состояние до работ",
    "project": "Водная техника",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "5"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/vodnaya-tehnika/6.avif",
    "alt": "Водная техника: этап подготовки",
    "project": "Водная техника",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "6"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/vodnaya-tehnika/7.avif",
    "alt": "Водная техника: промежуточный контроль",
    "project": "Водная техника",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "7"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/vodnaya-tehnika/8.avif",
    "alt": "Водная техника: готовый результат",
    "project": "Водная техника",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "8"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/vodnaya-tehnika/9.avif",
    "alt": "Водная техника: состояние до работ",
    "project": "Водная техника",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "9"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/vodnaya-tehnika/10.avif",
    "alt": "Водная техника: этап подготовки",
    "project": "Водная техника",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "10"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/vodnaya-tehnika/11.avif",
    "alt": "Водная техника: промежуточный контроль",
    "project": "Водная техника",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "11"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/vodnaya-tehnika/12.avif",
    "alt": "Водная техника: готовый результат",
    "project": "Водная техника",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "12"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/vodnaya-tehnika/13.avif",
    "alt": "Водная техника: состояние до работ",
    "project": "Водная техника",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "13"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/vodnaya-tehnika/14.avif",
    "alt": "Водная техника: этап подготовки",
    "project": "Водная техника",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "14"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20015,
    "name": "15",
    "fileName": "15.avif",
    "src": "./assets/allimages/vodnaya-tehnika/15.avif",
    "alt": "Водная техника: промежуточный контроль",
    "project": "Водная техника",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "15"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20016,
    "name": "16",
    "fileName": "16.avif",
    "src": "./assets/allimages/vodnaya-tehnika/16.avif",
    "alt": "Водная техника: готовый результат",
    "project": "Водная техника",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "16"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20017,
    "name": "17",
    "fileName": "17.avif",
    "src": "./assets/allimages/vodnaya-tehnika/17.avif",
    "alt": "Водная техника: состояние до работ",
    "project": "Водная техника",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "17"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20018,
    "name": "18",
    "fileName": "18.avif",
    "src": "./assets/allimages/vodnaya-tehnika/18.avif",
    "alt": "Водная техника: этап подготовки",
    "project": "Водная техника",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "18"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20019,
    "name": "19",
    "fileName": "19.avif",
    "src": "./assets/allimages/vodnaya-tehnika/19.avif",
    "alt": "Водная техника: промежуточный контроль",
    "project": "Водная техника",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "19"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20020,
    "name": "20",
    "fileName": "20.avif",
    "src": "./assets/allimages/vodnaya-tehnika/20.avif",
    "alt": "Водная техника: готовый результат",
    "project": "Водная техника",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "20"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20021,
    "name": "21",
    "fileName": "21.avif",
    "src": "./assets/allimages/vodnaya-tehnika/21.avif",
    "alt": "Водная техника: состояние до работ",
    "project": "Водная техника",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "21"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20022,
    "name": "22",
    "fileName": "22.avif",
    "src": "./assets/allimages/vodnaya-tehnika/22.avif",
    "alt": "Водная техника: этап подготовки",
    "project": "Водная техника",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "22"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20023,
    "name": "23",
    "fileName": "23.avif",
    "src": "./assets/allimages/vodnaya-tehnika/23.avif",
    "alt": "Водная техника: промежуточный контроль",
    "project": "Водная техника",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "23"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 20024,
    "name": "24",
    "fileName": "24.avif",
    "src": "./assets/allimages/vodnaya-tehnika/24.avif",
    "alt": "Водная техника: готовый результат",
    "project": "Водная техника",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Водная техника",
      "24"
    ],
    "category": "vodnaya-tehnika",
    "categoryLabel": "Водная техника"
  },
  {
    "id": 30001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/drugoe/1.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "1"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/drugoe/2.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "2"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/drugoe/3.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "3"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/drugoe/4.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "4"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/drugoe/5.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "5"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/drugoe/6.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "6"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/drugoe/7.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "7"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/drugoe/8.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "8"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/drugoe/9.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "9"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/drugoe/10.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "10"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/drugoe/11.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "11"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/drugoe/12.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "12"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/drugoe/13.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "13"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/drugoe/14.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "14"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30015,
    "name": "15",
    "fileName": "15.avif",
    "src": "./assets/allimages/drugoe/15.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "15"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30016,
    "name": "16",
    "fileName": "16.avif",
    "src": "./assets/allimages/drugoe/16.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "16"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30017,
    "name": "17",
    "fileName": "17.avif",
    "src": "./assets/allimages/drugoe/17.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "17"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30018,
    "name": "18",
    "fileName": "18.avif",
    "src": "./assets/allimages/drugoe/18.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "18"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30019,
    "name": "19",
    "fileName": "19.avif",
    "src": "./assets/allimages/drugoe/19.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "19"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30020,
    "name": "20",
    "fileName": "20.avif",
    "src": "./assets/allimages/drugoe/20.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "20"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30021,
    "name": "21",
    "fileName": "21.avif",
    "src": "./assets/allimages/drugoe/21.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "21"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30022,
    "name": "22",
    "fileName": "22.avif",
    "src": "./assets/allimages/drugoe/22.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "22"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30023,
    "name": "23",
    "fileName": "23.avif",
    "src": "./assets/allimages/drugoe/23.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "23"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30024,
    "name": "24",
    "fileName": "24.avif",
    "src": "./assets/allimages/drugoe/24.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "24"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30025,
    "name": "25",
    "fileName": "25.avif",
    "src": "./assets/allimages/drugoe/25.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "25"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30026,
    "name": "26",
    "fileName": "26.avif",
    "src": "./assets/allimages/drugoe/26.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "26"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30027,
    "name": "27",
    "fileName": "27.avif",
    "src": "./assets/allimages/drugoe/27.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "27"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30028,
    "name": "28",
    "fileName": "28.avif",
    "src": "./assets/allimages/drugoe/28.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "28"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30029,
    "name": "29",
    "fileName": "29.avif",
    "src": "./assets/allimages/drugoe/29.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "29"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30030,
    "name": "30",
    "fileName": "30.avif",
    "src": "./assets/allimages/drugoe/30.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "30"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30031,
    "name": "31",
    "fileName": "31.avif",
    "src": "./assets/allimages/drugoe/31.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "31"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30032,
    "name": "32",
    "fileName": "32.avif",
    "src": "./assets/allimages/drugoe/32.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "32"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30033,
    "name": "33",
    "fileName": "33.avif",
    "src": "./assets/allimages/drugoe/33.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "33"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30034,
    "name": "34",
    "fileName": "34.avif",
    "src": "./assets/allimages/drugoe/34.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "34"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30035,
    "name": "35",
    "fileName": "35.avif",
    "src": "./assets/allimages/drugoe/35.avif",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "35"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30036,
    "name": "36",
    "fileName": "36.avif",
    "src": "./assets/allimages/drugoe/36.avif",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "36"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30037,
    "name": "37",
    "fileName": "37.avif",
    "src": "./assets/allimages/drugoe/37.avif",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "37"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30038,
    "name": "38",
    "fileName": "38.avif",
    "src": "./assets/allimages/drugoe/38.avif",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "38"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30039,
    "name": "39",
    "fileName": "39.jpg",
    "src": "./assets/allimages/drugoe/39.jpg",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "39"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30040,
    "name": "40",
    "fileName": "40.jpg",
    "src": "./assets/allimages/drugoe/40.jpg",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "40"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30041,
    "name": "41",
    "fileName": "41.jpg",
    "src": "./assets/allimages/drugoe/41.jpg",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "41"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30042,
    "name": "42",
    "fileName": "42.jpg",
    "src": "./assets/allimages/drugoe/42.jpg",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "42"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30043,
    "name": "43",
    "fileName": "43.jpg",
    "src": "./assets/allimages/drugoe/43.jpg",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "43"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30044,
    "name": "44",
    "fileName": "44.jpg",
    "src": "./assets/allimages/drugoe/44.jpg",
    "alt": "Другое: готовый результат",
    "project": "Другое",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "44"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30045,
    "name": "45",
    "fileName": "45.jpg",
    "src": "./assets/allimages/drugoe/45.jpg",
    "alt": "Другое: состояние до работ",
    "project": "Другое",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "45"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30046,
    "name": "46",
    "fileName": "46.jpg",
    "src": "./assets/allimages/drugoe/46.jpg",
    "alt": "Другое: этап подготовки",
    "project": "Другое",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "46"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 30047,
    "name": "47",
    "fileName": "47.jpg",
    "src": "./assets/allimages/drugoe/47.jpg",
    "alt": "Другое: промежуточный контроль",
    "project": "Другое",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Другое",
      "47"
    ],
    "category": "drugoe",
    "categoryLabel": "Другое"
  },
  {
    "id": 40001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/kmd/1.avif",
    "alt": "КМД: состояние до работ",
    "project": "КМД",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "1"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/kmd/2.avif",
    "alt": "КМД: этап подготовки",
    "project": "КМД",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "2"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/kmd/3.avif",
    "alt": "КМД: промежуточный контроль",
    "project": "КМД",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "3"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/kmd/4.avif",
    "alt": "КМД: готовый результат",
    "project": "КМД",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "4"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/kmd/5.avif",
    "alt": "КМД: состояние до работ",
    "project": "КМД",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "5"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/kmd/6.avif",
    "alt": "КМД: этап подготовки",
    "project": "КМД",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "6"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/kmd/7.avif",
    "alt": "КМД: промежуточный контроль",
    "project": "КМД",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "7"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/kmd/8.avif",
    "alt": "КМД: готовый результат",
    "project": "КМД",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "8"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/kmd/9.avif",
    "alt": "КМД: состояние до работ",
    "project": "КМД",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "9"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/kmd/10.avif",
    "alt": "КМД: этап подготовки",
    "project": "КМД",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "10"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/kmd/11.avif",
    "alt": "КМД: промежуточный контроль",
    "project": "КМД",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "11"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/kmd/12.avif",
    "alt": "КМД: готовый результат",
    "project": "КМД",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "12"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/kmd/13.avif",
    "alt": "КМД: состояние до работ",
    "project": "КМД",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "13"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/kmd/14.avif",
    "alt": "КМД: этап подготовки",
    "project": "КМД",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "14"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40015,
    "name": "15",
    "fileName": "15.avif",
    "src": "./assets/allimages/kmd/15.avif",
    "alt": "КМД: промежуточный контроль",
    "project": "КМД",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "15"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 40016,
    "name": "16",
    "fileName": "16.avif",
    "src": "./assets/allimages/kmd/16.avif",
    "alt": "КМД: готовый результат",
    "project": "КМД",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "КМД",
      "16"
    ],
    "category": "kmd",
    "categoryLabel": "КМД"
  },
  {
    "id": 50001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/krany-kmu/1.avif",
    "alt": "Краны и КМУ: состояние до работ",
    "project": "Краны и КМУ",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "1"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/krany-kmu/2.avif",
    "alt": "Краны и КМУ: этап подготовки",
    "project": "Краны и КМУ",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "2"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/krany-kmu/3.avif",
    "alt": "Краны и КМУ: промежуточный контроль",
    "project": "Краны и КМУ",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "3"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/krany-kmu/4.avif",
    "alt": "Краны и КМУ: готовый результат",
    "project": "Краны и КМУ",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "4"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/krany-kmu/5.avif",
    "alt": "Краны и КМУ: состояние до работ",
    "project": "Краны и КМУ",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "5"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/krany-kmu/6.avif",
    "alt": "Краны и КМУ: этап подготовки",
    "project": "Краны и КМУ",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "6"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/krany-kmu/7.avif",
    "alt": "Краны и КМУ: промежуточный контроль",
    "project": "Краны и КМУ",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "7"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/krany-kmu/8.avif",
    "alt": "Краны и КМУ: готовый результат",
    "project": "Краны и КМУ",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "8"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/krany-kmu/9.avif",
    "alt": "Краны и КМУ: состояние до работ",
    "project": "Краны и КМУ",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "9"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/krany-kmu/10.avif",
    "alt": "Краны и КМУ: этап подготовки",
    "project": "Краны и КМУ",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "10"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/krany-kmu/11.avif",
    "alt": "Краны и КМУ: промежуточный контроль",
    "project": "Краны и КМУ",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "11"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/krany-kmu/12.avif",
    "alt": "Краны и КМУ: готовый результат",
    "project": "Краны и КМУ",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "12"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/krany-kmu/13.avif",
    "alt": "Краны и КМУ: состояние до работ",
    "project": "Краны и КМУ",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "13"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 50014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/krany-kmu/14.avif",
    "alt": "Краны и КМУ: этап подготовки",
    "project": "Краны и КМУ",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Краны и КМУ",
      "14"
    ],
    "category": "krany-kmu",
    "categoryLabel": "Краны и КМУ"
  },
  {
    "id": 60001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/kuzova-ramy/1.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "1"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/kuzova-ramy/2.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "2"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/kuzova-ramy/3.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "3"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/kuzova-ramy/4.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "4"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/kuzova-ramy/5.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "5"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/kuzova-ramy/6.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "6"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/kuzova-ramy/7.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "7"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/kuzova-ramy/8.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "8"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/kuzova-ramy/9.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "9"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/kuzova-ramy/10.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "10"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/kuzova-ramy/11.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "11"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/kuzova-ramy/12.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "12"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/kuzova-ramy/13.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "13"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/kuzova-ramy/14.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "14"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60015,
    "name": "15",
    "fileName": "15.avif",
    "src": "./assets/allimages/kuzova-ramy/15.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "15"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60016,
    "name": "16",
    "fileName": "16.avif",
    "src": "./assets/allimages/kuzova-ramy/16.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "16"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60017,
    "name": "17",
    "fileName": "17.avif",
    "src": "./assets/allimages/kuzova-ramy/17.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "17"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60018,
    "name": "18",
    "fileName": "18.avif",
    "src": "./assets/allimages/kuzova-ramy/18.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "18"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60019,
    "name": "19",
    "fileName": "19.avif",
    "src": "./assets/allimages/kuzova-ramy/19.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "19"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60020,
    "name": "20",
    "fileName": "20.avif",
    "src": "./assets/allimages/kuzova-ramy/20.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "20"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60021,
    "name": "21",
    "fileName": "21.avif",
    "src": "./assets/allimages/kuzova-ramy/21.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "21"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60022,
    "name": "22",
    "fileName": "22.avif",
    "src": "./assets/allimages/kuzova-ramy/22.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "22"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60023,
    "name": "23",
    "fileName": "23.avif",
    "src": "./assets/allimages/kuzova-ramy/23.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "23"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60024,
    "name": "24",
    "fileName": "24.avif",
    "src": "./assets/allimages/kuzova-ramy/24.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "24"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60025,
    "name": "25",
    "fileName": "25.avif",
    "src": "./assets/allimages/kuzova-ramy/25.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "25"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60026,
    "name": "26",
    "fileName": "26.avif",
    "src": "./assets/allimages/kuzova-ramy/26.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "26"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60027,
    "name": "27",
    "fileName": "27.avif",
    "src": "./assets/allimages/kuzova-ramy/27.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "27"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60028,
    "name": "28",
    "fileName": "28.avif",
    "src": "./assets/allimages/kuzova-ramy/28.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "28"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60029,
    "name": "29",
    "fileName": "29.avif",
    "src": "./assets/allimages/kuzova-ramy/29.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "29"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60030,
    "name": "30",
    "fileName": "30.avif",
    "src": "./assets/allimages/kuzova-ramy/30.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "30"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60031,
    "name": "31",
    "fileName": "31.avif",
    "src": "./assets/allimages/kuzova-ramy/31.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "31"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60032,
    "name": "32",
    "fileName": "32.avif",
    "src": "./assets/allimages/kuzova-ramy/32.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "32"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60033,
    "name": "33",
    "fileName": "33.avif",
    "src": "./assets/allimages/kuzova-ramy/33.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "33"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60034,
    "name": "34",
    "fileName": "34.avif",
    "src": "./assets/allimages/kuzova-ramy/34.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "34"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60035,
    "name": "35",
    "fileName": "35.avif",
    "src": "./assets/allimages/kuzova-ramy/35.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "35"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60036,
    "name": "36",
    "fileName": "36.avif",
    "src": "./assets/allimages/kuzova-ramy/36.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "36"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60037,
    "name": "37",
    "fileName": "37.avif",
    "src": "./assets/allimages/kuzova-ramy/37.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "37"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60038,
    "name": "38",
    "fileName": "38.avif",
    "src": "./assets/allimages/kuzova-ramy/38.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "38"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60039,
    "name": "39",
    "fileName": "39.avif",
    "src": "./assets/allimages/kuzova-ramy/39.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "39"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60040,
    "name": "40",
    "fileName": "40.avif",
    "src": "./assets/allimages/kuzova-ramy/40.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "40"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60041,
    "name": "41",
    "fileName": "41.avif",
    "src": "./assets/allimages/kuzova-ramy/41.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "41"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60042,
    "name": "42",
    "fileName": "42.avif",
    "src": "./assets/allimages/kuzova-ramy/42.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "42"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60043,
    "name": "43",
    "fileName": "43.avif",
    "src": "./assets/allimages/kuzova-ramy/43.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "43"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60044,
    "name": "44",
    "fileName": "44.avif",
    "src": "./assets/allimages/kuzova-ramy/44.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "44"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60045,
    "name": "45",
    "fileName": "45.avif",
    "src": "./assets/allimages/kuzova-ramy/45.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "45"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60046,
    "name": "46",
    "fileName": "46.avif",
    "src": "./assets/allimages/kuzova-ramy/46.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "46"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60047,
    "name": "47",
    "fileName": "47.avif",
    "src": "./assets/allimages/kuzova-ramy/47.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "47"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60048,
    "name": "48",
    "fileName": "48.avif",
    "src": "./assets/allimages/kuzova-ramy/48.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "48"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60049,
    "name": "49",
    "fileName": "49.avif",
    "src": "./assets/allimages/kuzova-ramy/49.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "49"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60050,
    "name": "50",
    "fileName": "50.avif",
    "src": "./assets/allimages/kuzova-ramy/50.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "50"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60051,
    "name": "51",
    "fileName": "51.avif",
    "src": "./assets/allimages/kuzova-ramy/51.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "51"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60052,
    "name": "52",
    "fileName": "52.avif",
    "src": "./assets/allimages/kuzova-ramy/52.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "52"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60053,
    "name": "53",
    "fileName": "53.avif",
    "src": "./assets/allimages/kuzova-ramy/53.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "53"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60054,
    "name": "54",
    "fileName": "54.avif",
    "src": "./assets/allimages/kuzova-ramy/54.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "54"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60055,
    "name": "55",
    "fileName": "55.avif",
    "src": "./assets/allimages/kuzova-ramy/55.avif",
    "alt": "Кузова и рамы: промежуточный контроль",
    "project": "Кузова и рамы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "55"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60056,
    "name": "56",
    "fileName": "56.avif",
    "src": "./assets/allimages/kuzova-ramy/56.avif",
    "alt": "Кузова и рамы: готовый результат",
    "project": "Кузова и рамы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "56"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60057,
    "name": "57",
    "fileName": "57.avif",
    "src": "./assets/allimages/kuzova-ramy/57.avif",
    "alt": "Кузова и рамы: состояние до работ",
    "project": "Кузова и рамы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "57"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 60058,
    "name": "58",
    "fileName": "58.avif",
    "src": "./assets/allimages/kuzova-ramy/58.avif",
    "alt": "Кузова и рамы: этап подготовки",
    "project": "Кузова и рамы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Кузова и рамы",
      "58"
    ],
    "category": "kuzova-ramy",
    "categoryLabel": "Кузова и рамы"
  },
  {
    "id": 70001,
    "name": "WhatsApp Image 2025-11-11 at 08.07.38 (2)",
    "fileName": "WhatsApp Image 2025-11-11 at 08.07.38 (2).avif",
    "src": "./assets/allimages/svar-raboty/WhatsApp Image 2025-11-11 at 08.07.38 (2).avif",
    "alt": "Свар. работы: состояние до работ",
    "project": "Свар. работы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Свар. работы",
      "WhatsApp Image 2025-11-11 at 08.07.38 (2)"
    ],
    "category": "svar-raboty",
    "categoryLabel": "Свар. работы"
  },
  {
    "id": 70002,
    "name": "WhatsApp Image 2025-11-11 at 08.07.41",
    "fileName": "WhatsApp Image 2025-11-11 at 08.07.41.avif",
    "src": "./assets/allimages/svar-raboty/WhatsApp Image 2025-11-11 at 08.07.41.avif",
    "alt": "Свар. работы: этап подготовки",
    "project": "Свар. работы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Свар. работы",
      "WhatsApp Image 2025-11-11 at 08.07.41"
    ],
    "category": "svar-raboty",
    "categoryLabel": "Свар. работы"
  },
  {
    "id": 70003,
    "name": "WhatsApp Image 2025-11-11 at 08.07.41 (2)",
    "fileName": "WhatsApp Image 2025-11-11 at 08.07.41 (2).avif",
    "src": "./assets/allimages/svar-raboty/WhatsApp Image 2025-11-11 at 08.07.41 (2).avif",
    "alt": "Свар. работы: промежуточный контроль",
    "project": "Свар. работы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Свар. работы",
      "WhatsApp Image 2025-11-11 at 08.07.41 (2)"
    ],
    "category": "svar-raboty",
    "categoryLabel": "Свар. работы"
  },
  {
    "id": 70004,
    "name": "WhatsApp Image 2025-11-11 at 08.07.41 (4)",
    "fileName": "WhatsApp Image 2025-11-11 at 08.07.41 (4).avif",
    "src": "./assets/allimages/svar-raboty/WhatsApp Image 2025-11-11 at 08.07.41 (4).avif",
    "alt": "Свар. работы: готовый результат",
    "project": "Свар. работы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Свар. работы",
      "WhatsApp Image 2025-11-11 at 08.07.41 (4)"
    ],
    "category": "svar-raboty",
    "categoryLabel": "Свар. работы"
  },
  {
    "id": 70005,
    "name": "WhatsApp Image 2025-11-11 at 08.07.43 (1)",
    "fileName": "WhatsApp Image 2025-11-11 at 08.07.43 (1).avif",
    "src": "./assets/allimages/svar-raboty/WhatsApp Image 2025-11-11 at 08.07.43 (1).avif",
    "alt": "Свар. работы: состояние до работ",
    "project": "Свар. работы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Свар. работы",
      "WhatsApp Image 2025-11-11 at 08.07.43 (1)"
    ],
    "category": "svar-raboty",
    "categoryLabel": "Свар. работы"
  },
  {
    "id": 80001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/traly-pricepy/1.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "1"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/traly-pricepy/2.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "2"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/traly-pricepy/3.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "3"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/traly-pricepy/4.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "4"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/traly-pricepy/5.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "5"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/traly-pricepy/6.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "6"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/traly-pricepy/7.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "7"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/traly-pricepy/8.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "8"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/traly-pricepy/9.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "9"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/traly-pricepy/10.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "10"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/traly-pricepy/11.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "11"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/traly-pricepy/12.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "12"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/traly-pricepy/13.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "13"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/traly-pricepy/14.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "14"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80015,
    "name": "15",
    "fileName": "15.avif",
    "src": "./assets/allimages/traly-pricepy/15.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "15"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80016,
    "name": "16",
    "fileName": "16.avif",
    "src": "./assets/allimages/traly-pricepy/16.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "16"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80017,
    "name": "17",
    "fileName": "17.avif",
    "src": "./assets/allimages/traly-pricepy/17.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "17"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80018,
    "name": "18",
    "fileName": "18.avif",
    "src": "./assets/allimages/traly-pricepy/18.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "18"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80019,
    "name": "19",
    "fileName": "19.avif",
    "src": "./assets/allimages/traly-pricepy/19.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "19"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80020,
    "name": "20",
    "fileName": "20.avif",
    "src": "./assets/allimages/traly-pricepy/20.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "20"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80021,
    "name": "21",
    "fileName": "21.avif",
    "src": "./assets/allimages/traly-pricepy/21.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "21"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80022,
    "name": "22",
    "fileName": "22.avif",
    "src": "./assets/allimages/traly-pricepy/22.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "22"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80023,
    "name": "23",
    "fileName": "23.avif",
    "src": "./assets/allimages/traly-pricepy/23.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "23"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80024,
    "name": "24",
    "fileName": "24.avif",
    "src": "./assets/allimages/traly-pricepy/24.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "24"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80025,
    "name": "25",
    "fileName": "25.avif",
    "src": "./assets/allimages/traly-pricepy/25.avif",
    "alt": "Тралы и прицепы: состояние до работ",
    "project": "Тралы и прицепы",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "25"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80026,
    "name": "26",
    "fileName": "26.avif",
    "src": "./assets/allimages/traly-pricepy/26.avif",
    "alt": "Тралы и прицепы: этап подготовки",
    "project": "Тралы и прицепы",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "26"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80027,
    "name": "27",
    "fileName": "27.avif",
    "src": "./assets/allimages/traly-pricepy/27.avif",
    "alt": "Тралы и прицепы: промежуточный контроль",
    "project": "Тралы и прицепы",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "27"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 80028,
    "name": "28",
    "fileName": "28.avif",
    "src": "./assets/allimages/traly-pricepy/28.avif",
    "alt": "Тралы и прицепы: готовый результат",
    "project": "Тралы и прицепы",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Тралы и прицепы",
      "28"
    ],
    "category": "traly-pricepy",
    "categoryLabel": "Тралы и прицепы"
  },
  {
    "id": 90001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/1.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "1"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/2.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "2"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/3.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "3"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/4.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "4"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/5.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "5"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/6.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "6"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/7.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "7"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/8.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "8"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90009,
    "name": "9",
    "fileName": "9.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/9.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "9"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90010,
    "name": "10",
    "fileName": "10.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/10.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "10"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90011,
    "name": "11",
    "fileName": "11.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/11.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "11"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90012,
    "name": "12",
    "fileName": "12.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/12.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "12"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90013,
    "name": "13",
    "fileName": "13.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/13.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "13"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90014,
    "name": "14",
    "fileName": "14.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/14.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "14"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90015,
    "name": "15",
    "fileName": "15.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/15.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "15"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90016,
    "name": "16",
    "fileName": "16.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/16.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "16"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90017,
    "name": "17",
    "fileName": "17.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/17.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "17"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90018,
    "name": "18",
    "fileName": "18.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/18.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "18"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90019,
    "name": "19",
    "fileName": "19.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/19.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "19"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90020,
    "name": "20",
    "fileName": "20.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/20.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "20"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90021,
    "name": "21",
    "fileName": "21.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/21.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "21"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90022,
    "name": "22",
    "fileName": "22.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/22.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "22"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90023,
    "name": "23",
    "fileName": "23.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/23.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "23"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90024,
    "name": "24",
    "fileName": "24.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/24.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "24"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90025,
    "name": "25",
    "fileName": "25.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/25.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "25"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90026,
    "name": "26",
    "fileName": "26.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/26.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "26"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90027,
    "name": "27",
    "fileName": "27.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/27.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "27"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90028,
    "name": "28",
    "fileName": "28.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/28.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "28"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90029,
    "name": "29",
    "fileName": "29.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/29.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "29"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90030,
    "name": "30",
    "fileName": "30.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/30.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "30"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90031,
    "name": "31",
    "fileName": "31.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/31.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "31"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90032,
    "name": "32",
    "fileName": "32.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/32.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "32"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90033,
    "name": "33",
    "fileName": "33.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/33.avif",
    "alt": "Трубы и металлоконструкции: состояние до работ",
    "project": "Трубы и металлоконструкции",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "33"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90034,
    "name": "34",
    "fileName": "34.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/34.avif",
    "alt": "Трубы и металлоконструкции: этап подготовки",
    "project": "Трубы и металлоконструкции",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "34"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90035,
    "name": "35",
    "fileName": "35.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/35.avif",
    "alt": "Трубы и металлоконструкции: промежуточный контроль",
    "project": "Трубы и металлоконструкции",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "35"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 90036,
    "name": "36",
    "fileName": "36.avif",
    "src": "./assets/allimages/truby-metallokonstrukcii/36.avif",
    "alt": "Трубы и металлоконструкции: готовый результат",
    "project": "Трубы и металлоконструкции",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Трубы и металлоконструкции",
      "36"
    ],
    "category": "truby-metallokonstrukcii",
    "categoryLabel": "Трубы и металлоконструкции"
  },
  {
    "id": 100001,
    "name": "1",
    "fileName": "1.avif",
    "src": "./assets/allimages/fasady/1.avif",
    "alt": "Фасады: состояние до работ",
    "project": "Фасады",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "1"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100002,
    "name": "2",
    "fileName": "2.avif",
    "src": "./assets/allimages/fasady/2.avif",
    "alt": "Фасады: этап подготовки",
    "project": "Фасады",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "2"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100003,
    "name": "3",
    "fileName": "3.avif",
    "src": "./assets/allimages/fasady/3.avif",
    "alt": "Фасады: промежуточный контроль",
    "project": "Фасады",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "3"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100004,
    "name": "4",
    "fileName": "4.avif",
    "src": "./assets/allimages/fasady/4.avif",
    "alt": "Фасады: готовый результат",
    "project": "Фасады",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "4"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100005,
    "name": "5",
    "fileName": "5.avif",
    "src": "./assets/allimages/fasady/5.avif",
    "alt": "Фасады: состояние до работ",
    "project": "Фасады",
    "stage": "состояние до работ",
    "step": "состояние до работ",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "5"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100006,
    "name": "6",
    "fileName": "6.avif",
    "src": "./assets/allimages/fasady/6.avif",
    "alt": "Фасады: этап подготовки",
    "project": "Фасады",
    "stage": "этап подготовки",
    "step": "этап подготовки",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "6"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100007,
    "name": "7",
    "fileName": "7.avif",
    "src": "./assets/allimages/fasady/7.avif",
    "alt": "Фасады: промежуточный контроль",
    "project": "Фасады",
    "stage": "промежуточный контроль",
    "step": "промежуточный контроль",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "7"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  },
  {
    "id": 100008,
    "name": "8",
    "fileName": "8.avif",
    "src": "./assets/allimages/fasady/8.avif",
    "alt": "Фасады: готовый результат",
    "project": "Фасады",
    "stage": "готовый результат",
    "step": "готовый результат",
    "date": "",
    "title": "",
    "description": "",
    "tags": [
      "Фасады",
      "8"
    ],
    "category": "fasady",
    "categoryLabel": "Фасады"
  }
];
