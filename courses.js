/**
 * Official IIT Gandhinagar Semester Course Timetable Data
 * Extracted automatically with complete LTPC, venues, and slot mappings
 */

const SEMESTER_DATA = {
  "sem1": {
    "id": "sem1",
    "label": "Semester I (2026\u201327)",
    "version": "2026-27-SEM1",
    "courses": [
      {
        "code": "",
        "name": "Basic Science Elective",
        "dept": "OTHER",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-4",
        "credits": 4,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 303",
        "name": "Bionanotechnology \u2013 Principles and Applications",
        "dept": "BE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Mukesh Dhanka(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "BE303- Bionanotechnology - 2026.docx"
      },
      {
        "code": "BE 305",
        "name": "Origins of Species",
        "dept": "BE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Umashankar Singh(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "BE305"
      },
      {
        "code": "BE 404",
        "name": "Genetic Engineering \u2013 Principles and Applications",
        "dept": "BE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharmistha Majumdar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "BE404 course plan"
      },
      {
        "code": "BE 614",
        "name": "Biostatistics",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Ashutosh Srivastava(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lab",
            "venue": "10/105"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lab",
            "venue": "10/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "BE614_course_description.pdf"
      },
      {
        "code": "BE 616",
        "name": "Human Physiology",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Karla Patricia Mercado-Shekhar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "BE 616 Human Physiology Course Plan Sem I 2026-27.pdf"
      },
      {
        "code": "BE 618",
        "name": "Molecular Biotechnology",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Subramanian Sankaranarayanan(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "BE Lab"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "BE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Molecular Biotechnology Course plan 2026.1.docxe"
      },
      {
        "code": "BE 621",
        "name": "Peptide Technologies",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "1.5-0-3-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sharad Gupta(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "BE Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "BE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Peptide Technologies course plan"
      },
      {
        "code": "BE 622",
        "name": "Applied Stem Cells Technologies",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dhiraj D Bhatia(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://docs.google.com/document/d/1KdClKDUCfOw-lyAqLro2DI1JBJnyJZJy/edit?usp=sharing&ouid=114828150794801814953&rtpof=true&sd=true"
      },
      {
        "code": "BE 623",
        "name": "Biocomputing",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Ashutosh Srivastava(I+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "BE623_course_description.pdf"
      },
      {
        "code": "BE 625",
        "name": "AI Applications in Life Sciences",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharad Gupta(I),Krishna Prasad Miyapuram(I),Ashutosh Srivastava(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/101, 7/110"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/101, 7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "BE 691-V",
        "name": "Special Topics in Biological Engineering: Organ Transplantations",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Rohil Jain(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BS 192",
        "name": "Undergraduate Science Laboratory",
        "dept": "BS",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-3-3",
        "credits": 3,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Partha Pratim Roy(I+L),Priya Tiwari(T),Chandan Kumar(T),Naveen Sisodia(L),Priyabrata Ghana(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lab",
            "venue": "PH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course_Policy_Chemistry_Physics.pdf"
      },
      {
        "code": "BS 401",
        "name": "Nanoscale Science",
        "dept": "BS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Kabeer Jasuja(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": ""
      },
      {
        "code": "CE 201",
        "name": "Earth Materials and Processes",
        "dept": "CE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-3-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Pankaj Khanna(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "CE Lab"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "CE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Content"
      },
      {
        "code": "CE 203",
        "name": "Geospatial Engineering",
        "dept": "CE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-3-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Vimal Mishra(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "10/102"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 301",
        "name": "Soil Mechanics",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-2-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 2,
        "instructor": "Amit Prashant(I+T),Ajanta Sachan(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "CE Lab"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lab",
            "venue": "CE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://1drv.ms/b/c/7601c78936386427/IQDUhDvHo6k_R5vZuHa5EHiKAeFE9X3U2gUCeJrpU_asg9U?e=isUyUj"
      },
      {
        "code": "CE 310",
        "name": "Hydrology and Hydraulics",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Pranab Kumar Mohapatra(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Lesson Plan"
      },
      {
        "code": "CE 312",
        "name": "Design of Steel Structures",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Gaurav(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://gauravs.people.iitgn.ac.in/310.1_CE312_Fall2026.html"
      },
      {
        "code": "CE 315",
        "name": "Civil Engineering Materials",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Krishna Siva Teja Chopperla(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:b:/g/personal/siva_chopperla_iitgn_ac_in/IQBg5Fv7TOB3RoqYHpULkmhHAaB-hEx0eqmwldaQOv5HHOA?e=aS00qS"
      },
      {
        "code": "CE 316",
        "name": "Integrated Waste Management and Circular Economy",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhishek Singhal(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 404",
        "name": "Transportation Engineering",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sushobhan Sen(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CE 404 2026-27 Sem I Syllabus.docx"
      },
      {
        "code": "CE 601",
        "name": "Advanced Geotechnical Engineering",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-3-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Ajanta Sachan(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "CE Lab"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "CE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CE 601 Course plan"
      },
      {
        "code": "CE 607",
        "name": "Advanced Structural Analysis",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dhiman Basu(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 611",
        "name": "Advanced Engineering Hydrology",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharad Kumar Jain(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan CE 611"
      },
      {
        "code": "CE 622",
        "name": "Structural Dynamics",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Srinivasan Chandrasekaran(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "CE 624",
        "name": "River Engineering",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Subhasish Dey(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1qTdZyUilgbww7hzate9tt6ZaH0--F9EU/edit?usp=share_link&ouid=108119040002855153213&rtpof=true&sd=true"
      },
      {
        "code": "CE 625",
        "name": "Advanced Hydraulic Engineering",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pranab Kumar Mohapatra(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 627",
        "name": "Slopes and Retaining Structures",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "S.R.Gandhi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan CE 627"
      },
      {
        "code": "CE 634",
        "name": "Air Pollution Control Engineering",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sameer Patel(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 635",
        "name": "Pavement Materials and Design",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sushobhan Sen(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CE 635 2026-27 Sem I Syllabus.docx"
      },
      {
        "code": "CE 637",
        "name": "Infrastructure Systems: Planning and Management",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Udit Bhatia(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://infra2026.floodresq.com/"
      },
      {
        "code": "CE 638",
        "name": "Advanced Concrete Technology",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Krishna Siva Teja Chopperla(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:b:/g/personal/siva_chopperla_iitgn_ac_in/IQDViUd4Rm2jQ5lweXtnY_YbAVSy0yPJ510k8dxXX30yl7U?e=Pp67wQ"
      },
      {
        "code": "CE 640",
        "name": "Hydrodynamics of Sediment Transport",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Subhasish Dey(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1qTdZyUilgbww7hzate9tt6ZaH0--F9EU/edit?usp=share_link&ouid=108119040002855153213&rtpof=true&sd=true"
      },
      {
        "code": "CE 642",
        "name": "Integrated Waste Management and Circular Economy",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhishek Singhal(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 691-VI",
        "name": "Special Topics in Civil Engineering: Domestic Wastewater Engineering (Treatment and Reuse)",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudhir Kumar Arora(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1m24H1akjtw4YoNfSIiM1g3hL2__gmo7_/view?usp=share_link"
      },
      {
        "code": "CE 691-VIII",
        "name": "Special Topics in Civil Engineering: Administration of Contracts in the Infrastructure Industry",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Col. Kishore(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 692-II",
        "name": "Special Topics in Civil Engineering: Water Resources Governance",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "JP Gupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CG 501",
        "name": "Computation and Cognition",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vaibhav Tripathi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CG 503",
        "name": "Fundamentals of Cognitive Psychology",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Meera Mary Sunny(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan"
      },
      {
        "code": "CG 504",
        "name": "Research Methods in Cognitive Science",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "1.5-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Mahalakshmi Ramamurthy(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan"
      },
      {
        "code": "CG 505",
        "name": "Fundamental Neuroscience",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pratik Mutha(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CG 606",
        "name": "Philosophy of Mind",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jaison A. Manjaly(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CG 607",
        "name": "Emotion and Cognition",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-1-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1,
        "instructor": "Meera Mary Sunny(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": ""
      },
      {
        "code": "CG 612",
        "name": "Neural Plasticity",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Leslee Lazar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:b:/g/personal/leslee_lazar_iitgn_ac_in/IQA8BAWD_qOqTJ2APbJmw4kyATTGGM11tUJa0f9-o7XuCjM?e=dyuuEe"
      },
      {
        "code": "CG 615",
        "name": "AI & Human Cognition",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Sabyasachi Shivkumar(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "tutorial",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CG 691-V",
        "name": "Special Topics in Cognitive Science: The Multilingual Brain",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jooyung Kim(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CG691-V_The Multilingual Brain_2026-27_SEM1_Syllabus_Kim"
      },
      {
        "code": "CG 691-VIII",
        "name": "Special Topics in Cognitive Sciences: Advanced Writing for Cognitive and Brain Sciences",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "1-0-3-4",
        "credits": 4,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Leslee Lazar(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "7/201"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:b:/g/personal/leslee_lazar_iitgn_ac_in/IQBn8rw_FuGwSrdyBK18zvPMAe5OkrciqywpkZxGzugMRpQ?e=wNzZVR"
      },
      {
        "code": "CH 001",
        "name": "Preparatory Courses",
        "dept": "CH",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Biswajit Mondal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 302",
        "name": "Electrochemical Science and Engineering",
        "dept": "CH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sudhanshu Sharma(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "tutorial",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CH 506",
        "name": "Physical Organic Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Kuljeet Kaur(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Updated Course Plan"
      },
      {
        "code": "CH 511",
        "name": "Quantum Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anirban Mondal(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CH 513",
        "name": "Advanced Organic Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sivapriya Kirubakaran(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://docs.google.com/document/d/19iUzT5ju2-TF4lM4pmuEiSdFvsBtT20DGIyXNMBUdi8/edit?tab=t.0"
      },
      {
        "code": "CH 528",
        "name": "Transition Metal Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Priyabrata Ghana(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CH 529",
        "name": "AI in Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anirban Mondal(I)",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course_Plan_Quantum_Chemistry.docx.pdf"
      },
      {
        "code": "CH 616",
        "name": "Applied Chemical Biology",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudipta Basu(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://drive.google.com/file/d/13aHcvY0HF-0uqXoD8DvgIO38Ocro_UMH/view?usp=sharing"
      },
      {
        "code": "CH 622",
        "name": "Interpretative Organic Spectroscopy",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sriram V Gundimeda(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://docs.google.com/document/d/1HRo7a5vf166d4I7NHb_u5lNFA9MdrRQZ/edit?usp=drive_link&ouid=100922624225150130455&rtpof=true&sd=true"
      },
      {
        "code": "CH 624",
        "name": "Molecular Spectroscopy",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Saumyakanti Khatua(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://drive.google.com/file/d/1o_4bi7BrdQ1NOSvZYXaXR39-2JJ1AgvH/view?usp=sharing"
      },
      {
        "code": "CH 626",
        "name": "Asymmetric Synthesis and Catalysis",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Chandrakumar Appayee(I), Vatsal Chande(GTF/T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "tutorial",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://drive.google.com/file/d/1K8q7ie60YTPp0yCOhZQy-4_riBhnTOvQ/view?usp=sharing"
      },
      {
        "code": "CH 627",
        "name": "Metabolism & Biosynthesis",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bhaskar Datta(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Policy & Syllabus"
      },
      {
        "code": "CH 634",
        "name": "Introduction to Molecular Dynamics",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sairam Swaroop Mallajosyula(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CH 635",
        "name": "Chemical Crystallography",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "2-0-1-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 0,
        "lab_hrs": 1,
        "instructor": "Vijay Thiruvenkatam(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "CH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CH 636",
        "name": "Statistical thermodynamics and its applications in chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sairam Swaroop Mallajosyula(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "CH 637",
        "name": "Organic Electronics",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Partha Pratim Roy(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": ""
      },
      {
        "code": "CH 640",
        "name": "Bio-inorganic Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Biswajit Mondal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan for CH640_Bio-inorganic Chemistry.pdf"
      },
      {
        "code": "CH 641",
        "name": "Chemistry of Energy Materials",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manisha Samanta(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CH641-course-plan-2025 -Samanta.pdf"
      },
      {
        "code": "CL 201",
        "name": "Chemical Process Calculations",
        "dept": "CL",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1.5-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Pratyush Dayal(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "tutorial",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 202",
        "name": "Chemical Engineering Thermodynamics",
        "dept": "CL",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kaustubh S Rane(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "tutorial",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 203",
        "name": "Process Fluid Mechanics",
        "dept": "CL",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Abinaya Sampath(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "tutorial",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 204",
        "name": "Heat Transfer",
        "dept": "CL",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sameer V Dalvi(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "tutorial",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "tutorial",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 313",
        "name": "Chemical Reaction Engineering - II",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kabeer Jasuja(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "tutorial",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "tutorial",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan                          Google classroom link"
      },
      {
        "code": "CL 314",
        "name": "Separation Processes - I",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Karthik Subramaniam Pushpavanam(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "tutorial",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "tutorial",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 315",
        "name": "Process Dynamics and Control",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mithun Radhakrishna(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "tutorial",
            "venue": "10/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "tutorial",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 324",
        "name": "Introduction to Polymer Science and Engineering",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 326",
        "name": "Integrated Chemical Engineering Lab-I",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-4.5-3",
        "credits": 3,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 4.5,
        "instructor": "Biswajit Saha(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "CL Lab"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "CL Lab"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lab",
            "venue": "CL Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:b:/g/personal/bsaha_iitgn_ac_in/IQB_Rgl0TgbkToHNbFSrEWxeAaWb4yVCjqBd423XZHJWJLU?e=9eNIBR"
      },
      {
        "code": "CL 328",
        "name": "Chemical Engineering Practice in Industry",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "1.5-0-0-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Kaustubh S Rane(I),Nitin U. Padhiyar(I)",
        "slots": [
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 353",
        "name": "Introduction to Process Safety",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "1.5-0-0-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Chinmay Ghoroi(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 426",
        "name": "Biochemical Engineering",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Karthik Subramaniam Pushpavanam(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 601",
        "name": "Advance Transport Phenomena",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Prachi Thareja(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "tutorial",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan CL 601"
      },
      {
        "code": "CL 602",
        "name": "Advanced Thermodynamics",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Soumajit Dutta(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "tutorial",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CL 602 Advanced Thermodynamics"
      },
      {
        "code": "CL 604",
        "name": "Advanced Reaction Engineering",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Chinmay Ghoroi(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 633",
        "name": "Applications of AI in ChE",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Nitin U. Padhiyar(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "tutorial",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/spreadsheets/d/1Zx1kEtyE5g7EDXIoiRjVp6-v9PuVhmZDzdBRDxTgGwI/edit?gid=1235957912#gid=1235957912"
      },
      {
        "code": "CL 635",
        "name": "Integrated Principles of Chemical Engineering",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sameer Dalvi(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CL 635-Course Plan"
      },
      {
        "code": "CL XXX",
        "name": "Discipline Elective",
        "dept": "CL",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-4",
        "credits": 4,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 202",
        "name": "Software Tools and Techniques for CSE",
        "dept": "CS",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Abhishek Bichhawat(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "Harsha Patel Learning Theatre,10/204"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "Harsha Patel Learning Theatre,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CS 203",
        "name": "Software Tools & Techniques for AI",
        "dept": "CS",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Yogesh Kumar Meena(I+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "10/203,10/204"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "10/203,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course webpage"
      },
      {
        "code": "CS 328",
        "name": "Introduction to Data Science",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Nirmal Kumar Sancheti(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "tutorial",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CS328 Introduction to Data Science"
      },
      {
        "code": "CS 329",
        "name": "Foundations of AI: Multiagent Systems",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manisha Padala(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Website"
      },
      {
        "code": "CS 330",
        "name": "Operating Systems",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Balagopal Komarath(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "10/203,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CS 301: OS - Aug 2026"
      },
      {
        "code": "CS 331",
        "name": "Computer Networks",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Sameer G Kulkarni(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CS 435",
        "name": "Human-Computer Interaction",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Yogesh Kumar Meena(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course webpage"
      },
      {
        "code": "CS 437",
        "name": "AI-Assisted Software Development Lab",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Arjun Arul(L),Anup Kalbalia(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "10/203"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "10/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/15bylbWLm5ylzU4_RrZUUwUBbkBrQozCJfZginxrwfns/edit?usp=drivesdk"
      },
      {
        "code": "CS 610",
        "name": "Algorithms",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bireswar Das(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CS 612",
        "name": "Computer Systems",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ajay Singh(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CS 612 Computer Systems - Course plan and Syllabus.docx"
      },
      {
        "code": "CS 613",
        "name": "Natural Language Processing",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Mayank Singh(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Webpage"
      },
      {
        "code": "CS 614",
        "name": "Advanced Algorithms",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arjun Arul(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 619",
        "name": "CS Theory Toolkit",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anirban Dasgupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1DHyg6VoBb9hcpkJw1rTl6zxPpNmRReedm6YgFTSNZHA/edit?usp=drivesdk"
      },
      {
        "code": "CS 620",
        "name": "Incentives and Machine learning",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manisha Padala(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course website"
      },
      {
        "code": "CS 622",
        "name": "Combinatorial Game Theory",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jyothi Krishnan(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Combinatorial Game Theory Course Plan"
      },
      {
        "code": "CS 623",
        "name": "Algebraic Complexity Theory",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Balagopal Komarath(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CS 691-XVII",
        "name": "Special Topics in Computer Science: Combinatorial and Computational Aspects of Games",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Combinatorial Game Theory Course Plan"
      },
      {
        "code": "CS 691-XVIII",
        "name": "Special Topics Course: Algebraic Complexity theory",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Balagopal Komarath(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "ACT Course Plan (2026-27 sem 1)"
      },
      {
        "code": "DES 601",
        "name": "Visual Design for Academia",
        "dept": "DES",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sameer Sahasrabudhe(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "13/125"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lab",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "Course details\n\nGoogle Classroom link"
      },
      {
        "code": "EE 223",
        "name": "Electrical Machines",
        "dept": "EE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Ragavan K.(I+T+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Electrical Machines"
      },
      {
        "code": "EE 312",
        "name": "Engineering Electromagnetics",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Ravi Hedge(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1Mitg2tScGQkx5Uf_YOHr7_RVZp7UcnQsSYWoLQXkq0I/edit?usp=drivesdk"
      },
      {
        "code": "EE 322",
        "name": "Analog & Mixed Signal Circuits",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Madhav Kiritkumar Pathak(I+T+L),Dinesh Kumar Sharma(T+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre,7/208"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre,7/208"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 323",
        "name": "Digital Signal Processing",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Nithin George(I+T),Kartik Patel(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 333",
        "name": "Power Electronics",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Pallavi Bharadwaj(I+T+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "tutorial",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 434",
        "name": "Wireless System Design and Implementation",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Kartik Patel(I+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 617",
        "name": "VLSI Design",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Joycee Mekie(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "EE 639",
        "name": "Lasers",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arup Lal Chakraborty(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EE639 course plan\n\nGoogle Classroom e7nvknis"
      },
      {
        "code": "EE 644",
        "name": "Physics\u00a0of\u00a0Transistors",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sandip Lashkare(I)",
        "slots": [
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 648",
        "name": "Dynamic Behaviour of Electric Machines",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Ragavan K.(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "DBEM course plan"
      },
      {
        "code": "EE 651",
        "name": "CMOS Analog IC Design",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Tarun Kumar Agarwal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 659",
        "name": "Smart Grid",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Naran M Pindoriya(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "EE 662",
        "name": "Mixed Signal IC Design",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dinesh Kumar Sharma(I),Madhav Kiritkumar Pathak(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EE 662 course plan"
      },
      {
        "code": "EE 663",
        "name": "Advanced Wireless Communications",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Raghunandan M. Rao(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EE663 Course Plan"
      },
      {
        "code": "EE 664",
        "name": "High Frequency Engineering",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Kamla Prasan Ray(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course Plan"
      },
      {
        "code": "EE 671",
        "name": "Wireless System Design and Implementation",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Kartik Patel(I+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 691-VII",
        "name": "Special Topics in Electrical Engineering: Economics of Regulation in India",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anand Kumar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EH 304",
        "name": "Drone Data Acquisition, Processing and Interpretation",
        "dept": "EH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "1-0-2-2",
        "credits": 2,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 2,
        "instructor": "Pankaj Khanna(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lab",
            "venue": "10/105"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lab",
            "venue": "10/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "EH 401",
        "name": "Archaeology: Theory and Methods",
        "dept": "EH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharada V Channarayapatna(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "course contents and policies"
      },
      {
        "code": "EH 601",
        "name": "Earth Surface Processes in the Anthropocene",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Vikrant Jain(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "EH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": ""
      },
      {
        "code": "EH 605",
        "name": "Modeling of Earth System and Sustainability",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "R.N. Singh(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "https://drive.google.com/file/d/1bRaz0EZmUZm_ti2qyMZGRTRvzff1gkyg/view?usp=drive_link"
      },
      {
        "code": "EH 608",
        "name": "Biodiversity Conservation and Sustainable Development",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "C.N. Pandey(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course plan"
      },
      {
        "code": "EH 618",
        "name": "Computational Tools for Earth System Modeling",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "0-0-6-4",
        "credits": 4,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 6,
        "instructor": "Utsav Mannu(L)",
        "slots": [
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "EH 619",
        "name": "Geobiology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sonal Khanolkar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan"
      },
      {
        "code": "EH 620",
        "name": "Sequence Stratigraphy",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Pankaj Khanna(I+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "EH Lab"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "EH Lab"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "EH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Content"
      },
      {
        "code": "EH 624",
        "name": "Applied Micropaleontology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sonal Khanolkar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "EH 625",
        "name": "Environmental Geosciences",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Achyut Mishra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course details"
      },
      {
        "code": "EH 626",
        "name": "Reservoir Modelling and Simulation",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Achyut Mishra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course details"
      },
      {
        "code": "EH 627",
        "name": "Anthropocene: Human Impact on the Earth",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vikrant Jain(I),S. K. Tandon(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1Ako_ydenPXNgD0Gbye7kRTlY74I0OZ-9/view?usp=drive_link"
      },
      {
        "code": "EH 634",
        "name": "Dynamic Earth Surface and Nature Hazards",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Vikrant Jain(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lab",
            "venue": "11/204"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lab",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/18LniBcuUGOlWh2_yuM99ISU3EyR0q9yj/view?usp=sharing"
      },
      {
        "code": "EH 635",
        "name": "Archaeology: Theory and Methods",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharada V Channarayapatna(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "course contents and policies"
      },
      {
        "code": "EH 638",
        "name": "Rock Mechanics and Rock Engineering",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manab Mukherjee(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EH 639",
        "name": "Statistics for Earth Sciences",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Utsav Mannu(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "7/103"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Detail"
      },
      {
        "code": "EH 691-III",
        "name": "Special Topics in Earth Science: Microwave Remote Sensing",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prem Chand Pandey(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan"
      },
      {
        "code": "EH 691-XI",
        "name": "Special Topics in Earth Sciences: Stable Isotopes in Earth Systems",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "R. D. Deshpande(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Details_Stable Isotopes in Earth Systems.pdf"
      },
      {
        "code": "ES 101 (E)",
        "name": "Engineering Graphics",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Hari Sai Ganesh(I+L),Soumajit Dutta(L),Sameer Patel(L),S.R.Gandhi(L),Sai Praneeth(L),K.R. Jayaprakash(L),Uthraa K R(GTF/L),Prince Vats(GTF/L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lab",
            "venue": "Surendra C Sheth Learning Theatre,Jayshree S Sheth Learning Theatre,10/203,10/204,7/208,7/209,Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre,10/104,10/105,11/101,11/102"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lab",
            "venue": "Surendra C Sheth Learning Theatre,Jayshree S Sheth Learning Theatre,10/203,10/204,7/208,7/209,Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre,10/104,10/105,11/101,11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 101 (H)",
        "name": "Engineering Graphics",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Sameer Patel(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 112 (E)",
        "name": "Computing",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-0-3-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Shouvick Mondal(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "10/103,10/104,10/105, 10/105,10/204,Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lab",
            "venue": "10/103,10/104,10/105, 10/105,10/204,Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "B.Tech. ONLY",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 112 (H)",
        "name": "Computing",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-0-3-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Shouvick Mondal(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "B.Tech. ONLY",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 115 (E)",
        "name": "Design, Innovation, and Prototyping",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-3-5",
        "credits": 5,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "K Chelvakumar(I+L),Manasi Anand Kanetkar(I+L),Malay Dhamelia(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lab",
            "venue": "Makers' Bhavan, Tinkerers' Lab, etc."
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 115 (H)",
        "name": "Design, Innovation, and Prototyping",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-3-5",
        "credits": 5,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "K Chelvakumar(I+L),Manasi Anand Kanetkar(I+L),Malay Dhamelia(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 118",
        "name": "Materials for the Future",
        "dept": "ES",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Amit Arora(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lab",
            "venue": "CL Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 204",
        "name": "Digital Systems",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Manu Awasthi(I+T+L),Sameer G Kulkarni(T),Manoj D Gupta(T),Bireswar Das(T),Adithya Kumar(T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "tutorial",
            "venue": "10/103,7/108,7/109,7/208,11/101,11/102"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 221",
        "name": "Mechanics of Solids",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Manish Kumar(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 242",
        "name": "Data Structures and Algorithms I",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Manoj D Gupta(I+L),Anup Kalbalia(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "10/104,10/105,10/203,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Webpage"
      },
      {
        "code": "ES 243",
        "name": "Biology for Engineers",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "TBD(I+T)",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 244",
        "name": "Signals, Systems, and Random Processes",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Uttama Lahiri(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 245",
        "name": "Control Systems",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Vineet Vashista(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/16b4Jey_9XhKRdaFEoyUjCdtEDLl9gZtz/view?usp=sharing"
      },
      {
        "code": "ES 248",
        "name": "Introduction to Data Structures and Algorithms",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "1.5-0-3-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Anup Kalbalia(I+L),Arjun Arul(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "10/203"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "10/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://anup.github.io/courses/es248-2026-27/course-plan/"
      },
      {
        "code": "ES 335",
        "name": "Machine Learning",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Udit Bhatia(I+T),Krishna Prasad Miyapuram(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Website"
      },
      {
        "code": "ES 339",
        "name": "Integrated Circuit Fabrication Lab",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sandip Lashkare(L),Anagh Bhaumik(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "5/202"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 420",
        "name": "Industrial Control and Process Instrumentation",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-3-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "S. Rajendran(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 421",
        "name": "RFIC Design",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-3-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Kamla Prasan Ray(I+L),Tarun Kumar Agarwal(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 422",
        "name": "Semiconductor Foundry Engineering",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Amitabh Jain(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "ES_422_Plan - Google Docs"
      },
      {
        "code": "ES 604",
        "name": "Engineering Optimization",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sai Praneeth(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "ES 604 course plan"
      },
      {
        "code": "ES 606",
        "name": "Computational Neuroscience",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Krishna Miyapuram(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 607",
        "name": "Foundations of Fluid Dynamics",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Vinod Narayanan(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "tutorial",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 616",
        "name": "Digital Control Systems",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "S. Rajendran(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 621",
        "name": "Advanced Solid Mechanics",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Harmeet Singh(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "ES 626",
        "name": "Microfabrication and Semiconductor Processes",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jhuma Saha(I),Nihar Ranjan Mohapatra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 646",
        "name": "Elastodynamics and Vibrations",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "K.R. Jayaprakash(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 656",
        "name": "Human-Robot Interaction",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vineet Vashista(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1cfkjeuITM2BsI-oMOnxtCMuwbTSMZ1S9/view?usp=drive_link"
      },
      {
        "code": "ES 657",
        "name": "Biomedical Ultrasound",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Himanshu Shekhar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 662",
        "name": "Flexible Electronics: Materials, Methods and Devices",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Biswajit Saha(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:w:/g/personal/bsaha_iitgn_ac_in/IQAgc6De535kTI5BHvkyh-otASKy5pbIjDA1L5r_GBQxboI?e=Qyd2Li"
      },
      {
        "code": "ES 666",
        "name": "Computer Vision",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Shanmuganathan Raman(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://shanmugaiit.github.io/es666.html"
      },
      {
        "code": "ES 667",
        "name": "Deep Learning",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Nipun Batra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course webpage"
      },
      {
        "code": "ES 668",
        "name": "5G and Beyond",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ravi Hegde(I), Sameer Kulkarni(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 673",
        "name": "NeuroAI: Neuroscience & Artificial Intelligence",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vaibhav Tripathi(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan Final"
      },
      {
        "code": "ES 675",
        "name": "Photonics \u2013 Principles and Applications",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arup Lal Chakraborty(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 678",
        "name": "Machine Learning",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Udit Bhatia(I+T),Krishna Prasad Miyapuram(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Website"
      },
      {
        "code": "ES 679",
        "name": "RFIC Design",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-3-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Kamla Prasan Ray(I+L),Tarun Kumar Agarwal(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES XXX",
        "name": "Science Basket Course",
        "dept": "ES",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-4",
        "credits": 4,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 100",
        "name": "Foundation Programme",
        "dept": "FP",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-0-4",
        "credits": 4,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Achyut Mishra(I),Mahalakshmi Ramamurthy(I),Satyakam Kar(I),Kartik Patel(I),Sandip Lashkare(I),Anagh Bhaumik(I)",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 501",
        "name": "Aarohan (For 2026 MSc and MA students)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Orientation Programme: ALL New Postgraduate Students",
        "ltpc": "0-0-0-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 601",
        "name": "Aarohan (For 2026 MTech, PGDIIT and PhD students)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Orientation Programme: ALL New Postgraduate Students",
        "ltpc": "0-0-0-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 602",
        "name": "Writing (For Engineering PhD students and MTech Students) [Course will start from Monday]",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "1-0-3-4",
        "credits": 4,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sharmita Lahiri(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lab",
            "venue": "7/101,7/102,7/103,7/104,7/105,7/204,7/205,7/206,7/207"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lab",
            "venue": "7/101,7/102,7/103,7/104,7/105,7/204,7/205,7/206,7/207"
          }
        ],
        "prereq": "",
        "remarks": "Classes will commence from next Monday (10th August, 2026).",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1CA1z_AAB4S7DtStNdOVW2gCOzdfAi1E1/view?usp=sharing"
      },
      {
        "code": "FP 602 (CG)",
        "name": "Writing (PG Cognitive and Brain Science)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "1-0-3-4",
        "credits": 4,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Leslee Lazar(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "7/108"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "FP-602 (CG) - Course Policy-.pdf"
      },
      {
        "code": "FP 602 (CH)",
        "name": "Writing (PG Chemistry)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Partha Pratim Roy(I),Manisha Samanta(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 602 (MA)",
        "name": "Writing (PG Mathematics)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "1-0-3-4",
        "credits": 4,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Indranath Sengupta(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lab",
            "venue": "11/101, Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lab",
            "venue": "11/101, Jagdish Patel Learning Theatre,Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1I_DP3U7jNXovxSX18OEBgnmp84C4Qzjw/view?usp=sharing"
      },
      {
        "code": "GE 201",
        "name": "General Education II",
        "dept": "GE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Argha Manna(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium,Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium,Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 001",
        "name": "Preparatory Courses",
        "dept": "HS",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Aditi Kothiyal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 104",
        "name": "Foundational Sanskrit",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mana A Shah(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "tutorial",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/document/d/1nE3ISsoIzfwDzc-OcSw82HHaf_h8qIOMmaKJBaQhl4Y/edit?usp=sharing"
      },
      {
        "code": "HS 111",
        "name": "Urdu script and poetry",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mohd. Mubashshir Ahsan(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/document/d/1Z6Y-tkPtrLE9OhBIJF7T8y2HDJrxH3DiVPpC4nOOOBs/edit?usp=sharing"
      },
      {
        "code": "HS 112",
        "name": "Urdu poetry interpretation",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mohd. Mubashshir Ahsan(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "tutorial",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://drive.google.com/file/d/1228cDcLVN_5HSxkZvqo-L_K218L4eybU/view?usp=sharing"
      },
      {
        "code": "HS 151",
        "name": "Economics",
        "dept": "HS",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Deepak Singhania(I),Praharsh Mohanlal Patel(T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "tutorial",
            "venue": "Jasubhai Auditorium,7/101,7/102,7/103,7/105,7/107,7/110,7/201,7/204,7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1rHrc62tPltvkY5TUoBjNl3fV_2tuz-SC/view?usp=sharing"
      },
      {
        "code": "HS 152",
        "name": "Japanese Language for Beginners",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sweta Mistry(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 153",
        "name": "Advance Japanese Learning",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sweta Mistry(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "tutorial",
            "venue": "11/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 154",
        "name": "Mandarin for Beginners",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Hao Tsung Kao (I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "HS 155",
        "name": "Mandarin for Beginners - II",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Hao Tsung Kao (I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "HS 191",
        "name": "Introduction to writing I",
        "dept": "HS",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1-3-0-2",
        "credits": 2,
        "lecture_hrs": 1,
        "tutorial_hrs": 3,
        "lab_hrs": 0,
        "instructor": "Jooyung Kim(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/101,7/102,7/103,7/104,7/201,7/207,7/208,7/209,7/109,11/101"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "7/101,7/102,7/103,7/104,7/201,7/207,7/208,7/209,7/109,11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "HS191_2026-27_Introduction to Writing-I_Syllabus"
      },
      {
        "code": "HS 221",
        "name": "Introduction to Philosophy",
        "dept": "HS",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jaison Manjaly(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Outline"
      },
      {
        "code": "HS 392",
        "name": "Special Topics in HSS: Competitiveness and Ethical Leadership (first half)",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anurima Chatterjee(I)",
        "slots": [
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "HS 3XX",
        "name": "HSS Elective",
        "dept": "HS",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-nan",
        "credits": NaN,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 491-XI",
        "name": "Special Topics in HSS: Understanding and Designing Comics and Graphic Novels",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Argha Manna(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "HS 491-XIII",
        "name": "Special Topics in HSS:  Drawing Connections: Environmental Perception and Visual Anthropology",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Suman Choudhury(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "HS 491-XIV",
        "name": "Special Topics in HSS: Appreciation of Classical Indian Music",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pandit Mahendra D. Toke(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "5/203"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "5/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 492-XI",
        "name": "Special Topics in HSS: Real World Problem Solving: A Policy and Systems Approach",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Raj Kumar (IAS)(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 510",
        "name": "Perspectives on Indian Civilization",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "V.N. Prabhakar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "HS 510_Course Plan"
      },
      {
        "code": "HS 512",
        "name": "Political Thought",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Tanka Bahadur Subba(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/document/d/1-mZGG5iu3RfLAODe5jS6O8ywv9V_QMkg/edit?usp=drive_link&ouid=112722193455628803222&rtpof=true&sd=true"
      },
      {
        "code": "HS 515",
        "name": "The Politics of the Environment",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ambika Aiyadurai(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "HS 520",
        "name": "Ancient Indian Architecture",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "V.N. Prabhakar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "HS 520_Course Plan.pdf"
      },
      {
        "code": "HS 523",
        "name": "Quantitative Research Methods in Social Sciences",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Praharsh Mohanlal Patel(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "tutorial",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "Syllabus_Quantitative Methods.docx"
      },
      {
        "code": "HS 524",
        "name": "Qualitative Research Methods",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ambika Aiyadurai(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://drive.google.com/file/d/1TfdWZS0PBr0eLMgLXqznxEMHsml2XuKO/view?usp=drive_link"
      },
      {
        "code": "HS 526",
        "name": "Education, Technology and Society",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Aditi Kothiyal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "ETandS.pdf"
      },
      {
        "code": "HS 610",
        "name": "A Critical Journey Through Select Thoughts and Theories",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arnapurna Rath(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "A Critical Journey through Select Thoughts and Theories_January-April-2026_Sem-II.pdf"
      },
      {
        "code": "HS 631",
        "name": "Digital Cultures and New Media",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arnapurna Rath(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://sites.iitgn.ac.in/digitalstudies/"
      },
      {
        "code": "HS 633",
        "name": "Scarred Nations: Partition in the Indian Subcontinent",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Madhumita Sengupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:b:/g/personal/madhumitasg_iitgn_ac_in/IQBdJ0hTz8IER6rXG_FvDVuNAaqflnhH2Zcubjz2xkzgmtg?e=2pXgXW"
      },
      {
        "code": "HS 647",
        "name": "Literature, Theory and Social Context",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arka Chattopadhyay(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/document/d/1bJY9XxKFeaMph9iXwo6s0XXEMsWDSGLk/edit?usp=drive_link&ouid=103637075532236333832&rtpof=true&sd=true"
      },
      {
        "code": "HS 651",
        "name": "Critical Perspectives in Sociology",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Tanka Bahadur Subba(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/document/d/1nOk4PSP-NOLFFYGJxB7eqqQy7ZY_Ypri/edit?usp=drive_link&ouid=112722193455628803222&rtpof=true&sd=true"
      },
      {
        "code": "HS XXX",
        "name": "HSS Elective",
        "dept": "HS",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-4",
        "credits": 4,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 101",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 103",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 105",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 107",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 304",
        "name": "Ancient Indian Technology",
        "dept": "IN",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Alok Kumar Kanungo(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "11/205,11/206"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "11/205,11/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://drive.google.com/file/d/1N_NVxj1sORQmk_zXLa-apmPmSYxLGNxh/view?usp=sharing"
      },
      {
        "code": "IN 491",
        "name": "Special Topics: Foundations of User Experience",
        "dept": "IN",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Nuno Guimaraes(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "Online"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "Online"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "ONLINE ---- Course Plan Updated 2026-04-18"
      },
      {
        "code": "MA 001",
        "name": "Preparatory Courses",
        "dept": "MA",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sakshi Gupta(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 103 (E)",
        "name": "Calculus of Single Variable and Linear Algebra",
        "dept": "MA",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Abhinav Jha(I+T),Sudeshna Roy(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/102,7/104,7/105,7/106,7/107,7/202,7/203,7/204,7/205,7/206,7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 103 (H)",
        "name": "Calculus of Single Variable and Linear Algebra",
        "dept": "MA",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Abhinav Jha(I+T),Sudeshna Roy(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/109,7/203"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/109,7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 205",
        "name": "Calculus of Several Variables (first half)",
        "dept": "MA",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Tanya Kaushal Srivastava(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "Surendra C Sheth Learning Theatre,10/203,10/204,11/102,7/105,7/204,10/102,7/210"
          }
        ],
        "prereq": "",
        "remarks": "Maths Basket",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 206",
        "name": "Introduction to Complex Analysis (second half)",
        "dept": "MA",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Projesh Nath Choudhury(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "Maths Basket",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 501",
        "name": "Basic Algebra",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Akshaa Vatwani(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": ""
      },
      {
        "code": "MA 504 (A)",
        "name": "Linear Algebra",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Bipul Saurabh(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 509 (A)",
        "name": "Real Analysis of One Variable",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Chetan Pahlajani(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 510",
        "name": "Topology",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Sanjaykumar Amrutiya(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 513",
        "name": "AI and Mathematics",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Madhu Gupta(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 605",
        "name": "Commutative Algebra",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Jugal K. Verma(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "tutorial",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course Plan"
      },
      {
        "code": "MA 623",
        "name": "Number Theory",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Atul Abhay Dixit(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "tutorial",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course Plan"
      },
      {
        "code": "MA 624",
        "name": "Partial Differential Equations",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Jagmohan Tyagi(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "tutorial",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 626",
        "name": "Functional Analysis",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Rohit Kumar Mishra(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "tutorial",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 627",
        "name": "Algebraic Topology",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Arnab Saha(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "tutorial",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 630 (A)",
        "name": "Measure Theory & Probability",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Chetan Pahlajani(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 636",
        "name": "Introduction to Riemannian Geometry",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBD(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": ""
      },
      {
        "code": "MA 640",
        "name": "Integral Geometry in Imaging Sciences",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Rohit Kumar Mishra(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 642",
        "name": "Fourier Analysis on LCA Groups (first half)",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bipul Saurabh(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 643",
        "name": "Numerical Analysis for Partial Differential Equations",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhinav Jha(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 691-II",
        "name": "Special Topics in Mathematics: Hilbert Modules",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Gadadhar Misra(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 691-VIII",
        "name": "Special Topics in Mathematics: Spectral Graph Theory",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Projesh Nath Choudhury(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 206",
        "name": "Statics and Dynamics",
        "dept": "ME",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Harish J Palanthandalam-Madapusi(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "ME Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 207",
        "name": "Fluid Dynamics",
        "dept": "ME",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 1.5,
        "instructor": "Shubhangi Shamsundar Bansude(I+T),Uddipta Ghosh(T),Lokesh Malik(L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "tutorial",
            "venue": "11/101,11/102"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "ME Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 209",
        "name": "Principles of Manufacturing Processes",
        "dept": "ME",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Rakesh Singhai(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lab",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/19TmTi65Tp8N7TYFaZS2cB6qztPael3mB/view?usp=drive_link"
      },
      {
        "code": "ME 333",
        "name": "Mechanics of Materials",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1,
        "instructor": "Harini Subramanian(I+T),Ravi Sastri Ayyagari(T+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "tutorial",
            "venue": "7/204,7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:w:/g/personal/harini_subramanian_iitgn_ac_in/IQA3aYYcfycwTZ19p75hjFyLASY4KgNMHCupipwluzcyI50?e=90LUzj"
      },
      {
        "code": "ME 334",
        "name": "Heat and Mass Transfer",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-1-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 1,
        "instructor": "Atul Bhargav(I+T),Soumyadip Sett(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "tutorial",
            "venue": "10/104"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/spreadsheets/d/1xpeBE-BrDwbWADbGkZL81OL_LJQp8lJkLuGkDOvilVo/edit?gid=251186736#gid=251186736"
      },
      {
        "code": "ME 362",
        "name": "Introduction to Manufacturing Systems and Metrology",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Rakesh Singhai(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1QdOR1PDptsbmN36xXT0_QJv1PLzdJvZt/view?usp=drive_link"
      },
      {
        "code": "ME 491-I",
        "name": "Special Topics in Mechanical Engineering: Nondestructive Testing/Evaluation",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prabhat Munshi(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 605",
        "name": "Computational Fluid Dynamics",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Uddipta Ghosh(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "tutorial",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 639",
        "name": "Introduction to Robotics",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Madhu Vadali(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Org"
      },
      {
        "code": "ME 640",
        "name": "Fracture Mechanics",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ravi Sastri Ayyagari(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 648",
        "name": "Mathematical Tools for Mechanical Engineers",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Dilip S. Sundaram(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan  \nThe first lecture in on Wednesday (Aug 5) at 11:30 am in 7/210"
      },
      {
        "code": "ME 691-XXII",
        "name": "Special Topics in Mechanical Engineering: Fluid Dynamics at Small Scales",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Lokesh Malik(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "tutorial",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 691-XXIII",
        "name": "Special Topics in Mechanical Engineering: Foundations of Heat and Mass Transfer",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Soumyadip Sett(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "tutorial",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 692-X",
        "name": "Special Topics in Mechanical Engineering: Wind Engineering",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "1.5-0-1.5-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Dhwanil Shukla(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "ME Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MS 408",
        "name": "Financial Considerations in Engineering Decisions",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "K Chelvakumar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/document/d/19J5s3WCoh9IF7OkWe3yKJvwg7GoFemiXVX8HBSubZCw/edit?usp=sharing"
      },
      {
        "code": "MS 491",
        "name": "Special Topics in Management: Marketing Analytics",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Marcos Severos(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "Online"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "Online"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": ""
      },
      {
        "code": "MS 491-XIII",
        "name": "Special Topics in Management: An Introduction to Business, Organization & Finance",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Praveen Gupta(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre, 10:30 AM\u201312:30 PM, 11/102"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre, 10:30 AM\u201312:30 PM, 11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "https://docs.google.com/spreadsheets/d/1Q69LRre_CMxErJsZ7MDzi-Grju4LwzgJ/edit?usp=sharing&ouid=108217837746585842388&rtpof=true&sd=true"
      },
      {
        "code": "MS 491-XVI",
        "name": "Special Topics in Management: Lean Six Sigma",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Alok Bhatnagar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "Course Plan"
      },
      {
        "code": "MS 492-IX",
        "name": "Special Topics in Management: Managing People and Workplace Behaviour (first half)",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ramachandran Veetikazhi(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Managing People_CLASSWISE SCHEDULE_IITGn_DrVeetikazhi_2026.pdf"
      },
      {
        "code": "MS 492-VIII",
        "name": "Special Topics in Management: Leadership Development & Executive Presence (first half)",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ramachandran Veetikazhi(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "HSS",
        "course_plan": "LD&EP_CLASSWISE SCHEDULE_IITGn_DrVeetikazhi_2026.pdf"
      },
      {
        "code": "MSE 202",
        "name": "Materials Thermodynamics",
        "dept": "MSE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sesha Sai Behara(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 204",
        "name": "Transport Phenomena in Materials Engineering",
        "dept": "MSE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Amit Arora(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 206",
        "name": "Physics of Materials",
        "dept": "MSE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Satyakam Kar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Physics of Materials"
      },
      {
        "code": "MSE 304",
        "name": "Principles of Metal Extraction and Refining",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "S.P. Mehrotra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 313",
        "name": "Polymers, Ceramics and Composites",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Abhijit Mishra(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1M2_czf-0yC-0w2R-K1vtllVxyzIcHId4/edit?usp=sharing&ouid=107364619680903589902&rtpof=true&sd=true"
      },
      {
        "code": "MSE 314",
        "name": "Materials Selection and Design",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-3",
        "credits": 3,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Superb Misra(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 317",
        "name": "Materials Processing",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Emila Panda(I+T+L),Pradipta Ghosh(I+T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1jxK2NU_AkUNFHAiWbOCLyzjTBDTHdOId/view?usp=sharing"
      },
      {
        "code": "MSE 318",
        "name": "Introduction to Quantum Materials and Devices",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-3",
        "credits": 3,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anagh Bhaumik(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium, Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium, Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan_MSE 318.pdf"
      },
      {
        "code": "MSE 319",
        "name": "Additive Manufacturing and 3D Printing of Materials",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-3",
        "credits": 3,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Avinash Hariharan(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 352",
        "name": "Material Characterization Techniques",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Emila Panda(I+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "MSE Lab"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1XKogvsDbG2UkVcRGtYrwvWQRT6yDCJ0p/view?usp=drive_link"
      },
      {
        "code": "MSE 604",
        "name": "Deformation Behaviour of Materials",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pradipta Ghosh(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Pan"
      },
      {
        "code": "MSE 624",
        "name": "Thermo-mechanical Processing",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Amit Arora(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Outline"
      },
      {
        "code": "MSE 629",
        "name": "Structure and Defects of Materials",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prafull Pandey(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 631",
        "name": "Thermodynamics of Materials",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhay Raj Singh Gautam(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 632",
        "name": "Characterization of Materials",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-3-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sriharitha Rowthu(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "MSE Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "MSE205_Course Policy_2026-27_Sem II.pdf"
      },
      {
        "code": "MSE 636",
        "name": "AI for Materials Engineering",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Raghavan Ranganathan(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MTE 602",
        "name": "Analysis and Design of Marine Structures",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Srinivasan Chandrasekaran(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/106, 7/105"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/106, 7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "MTE 603",
        "name": "Dynamics of Maritime Structures",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Srinivasan Chandrasekaran(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "MTE 692-I",
        "name": "Special Topics in Maritime Engineering: French Language for Maritime Engineers (second half)",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manshika Mehta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 101",
        "name": "Physical Education",
        "dept": "PE",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 103",
        "name": "Physical Education",
        "dept": "PE",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 500",
        "name": "Physical Education (MSc and MA students)",
        "dept": "PE",
        "level": "Postgraduate",
        "category": "Additional Courses: Physical Education for Postgraduate Students",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 600",
        "name": "Physical Education (MTech and PhD students)",
        "dept": "PE",
        "level": "Postgraduate",
        "category": "Additional Courses: Physical Education for Postgraduate Students",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 001",
        "name": "Preparatory Courses",
        "dept": "PH",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Baradhwaj Colleppa(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 202",
        "name": "Introduction to Quantum Physics",
        "dept": "PH",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Vinod Chandra(I),Pinaki Banerjee(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "13/125,11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan:PH202"
      },
      {
        "code": "PH 203",
        "name": "Solid State Physics",
        "dept": "PH",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Krista Roluahpuia Khiangte(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Solid State Physics"
      },
      {
        "code": "PH 502",
        "name": "Mathematical Methods of Physics - I",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Prasanna Venkatesh Balasubramanian(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 503",
        "name": "Quantum Mechanics I",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Arpan Bhattacharyya(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 505",
        "name": "Classical Electrodynamics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Urjit Yajnik(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan Electrodynamics"
      },
      {
        "code": "PH 508",
        "name": "Classical Mechanics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Rusa Mandal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course plan"
      },
      {
        "code": "PH 510",
        "name": "Condensed Matter Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Abhisek Samanta(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan CMP"
      },
      {
        "code": "PH 609",
        "name": "Introduction to Einstein\u2019s Theory of General Relativity",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Urjit Yajnik(I+T),Pinaki Banerjee(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course plan"
      },
      {
        "code": "PH 610",
        "name": "Quantum Field Theory I",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Baradhwaj Coleppa(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan QFT"
      },
      {
        "code": "PH 611",
        "name": "X-ray Scattering: Concepts and Applications",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Rupak Banerjee(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 614",
        "name": "Atomic and Molecular Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Krishna Kanti Dey(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 643",
        "name": "Quantum Computing and Information",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "R.R. Puri(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course plan"
      },
      {
        "code": "PH 645",
        "name": "Topics in Soft and Active Matter Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Chandan Kumar(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course plan"
      },
      {
        "code": "PH 646",
        "name": "Advanced Statistical Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "R.R. Puri(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/206"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "course plan"
      },
      {
        "code": "PH 648",
        "name": "Semiconductor Optoelectronics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Gopinadhan Kalon(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "BS",
        "course_plan": "PH 648-SemiconductorOptoelectronics.pdf"
      },
      {
        "code": "PH 651",
        "name": "Nanomagnetism and Spintronics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Naveen Sisodia(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "coursepolicy_PH651_nanomagnetism_and_spintronics_sem1_2627.pdf"
      },
      {
        "code": "PH 652",
        "name": "Gravitational Wave Astronomy",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anand Sengupta(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      }
    ]
  },
  "sem2": {
    "id": "sem2",
    "label": "Semester II (2026\u201327)",
    "version": "2026-27-SEM2",
    "courses": [
      {
        "code": "",
        "name": "HSS Elective",
        "dept": "OTHER",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-nan",
        "credits": NaN,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 304",
        "name": "Introduction to Biomedical Engineering",
        "dept": "BE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Karla Patricia Mercado-Shekhar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "BE 304 Course Plan"
      },
      {
        "code": "BE 402",
        "name": "Biomolecular Forensics (second half)",
        "dept": "BE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bhaskar Datta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "BE 402 Course Plan"
      },
      {
        "code": "BE 407",
        "name": "Introduction to Cell Biology",
        "dept": "BE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Subramanian Sankaranarayanan(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Introduction to Cell Biology  BE407_Jan 2027.docx"
      },
      {
        "code": "BE 606",
        "name": "Neurophysiological Basis of Movement",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pratik Mutha(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 617",
        "name": "Novel Drug Delivery Technologies: Fundamental Principles and Engineering",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Mukesh Dhanka(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1WJLpeCAqrUuR5X1x7BRrRVf7WPGJDS7f/edit?usp=sharing&ouid=107984983868149659120&rtpof=true&sd=true"
      },
      {
        "code": "BE 619",
        "name": "Cellular Communication",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharmistha Majumdar(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 624",
        "name": "Protein Biologics: From Concept to Clinic",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sharad Gupta(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "BE 625",
        "name": "AI Applications in Life Sciences",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ashutosh Srivastava(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 626",
        "name": "Metabolic Engineering",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ashutosh Srivastava(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 627",
        "name": "Methods in Structural Biology",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Vijay Thiruvenkatam(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lab",
            "venue": "BE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 692",
        "name": "Special Topics in Biological Engineering: Animal Cell Culture Techniques",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "0-0-2-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 2,
        "instructor": "Sharmistha Majumdar(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "BE Lab"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "BE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "BE 692-I",
        "name": "Special Topics in Biological Engineering: Nucleic Acids Based Therapeutics",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dhiraj D Bhatia(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1Gg-6vqeDvcANR1q6V7OkMA-SroKqMDC_/edit?usp=sharing&ouid=101636742019395982784&rtpof=true&sd=true"
      },
      {
        "code": "BE 692-II",
        "name": "Special Topics in Biological Engineering: Medical Device Regulations (first half)",
        "dept": "BE",
        "level": "Postgraduate",
        "category": "Additional Courses: Biological Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Karla Patricia Mercado-Shekhar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "BE 692 Medical Device Regulations Course Plan"
      },
      {
        "code": "BS 401",
        "name": "Nanoscale Science",
        "dept": "BS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Kabeer Jasuja(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 202",
        "name": "Sustainability and Environment",
        "dept": "CE",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "1-0-3-3",
        "credits": 3,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Abhishek Singhal(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lab",
            "venue": "10/102"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 302",
        "name": "Structural Analysis",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Gaurav Srivastava(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "previous year plan for reference"
      },
      {
        "code": "CE 311",
        "name": "Design of Reinforced Concrete Structures",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Manish Kumar(I+T),K. Siva Teja Chopperla(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "tutorial",
            "venue": "7/206,7/102"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lab",
            "venue": "CE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 313",
        "name": "Environmental Science and Engineering",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sameer Patel(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 314",
        "name": "Geotechnical Engineering",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-1.5-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 1.5,
        "lab_hrs": 3,
        "instructor": "S R Gandhi(I+T),Ajanta Sachan(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "CE Lab"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "CE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CE 314 Course Plan 27.pdf"
      },
      {
        "code": "CE 403",
        "name": "Construction Technology & Management",
        "dept": "CE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "K. Siva Teja Chopperla(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 602",
        "name": "Analysis and Design of Foundation Systems",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-3-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Amit Prashant(I),Ajanta Sachan(L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "CE Lab"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "CE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 615",
        "name": "Structural Design for Fire",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Gaurav Srivastava(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "previous year plan for reference"
      },
      {
        "code": "CE 628",
        "name": "Applied Hydraulic Transients",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pranab Kumar Mohapatra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 629",
        "name": "Geosynthetics",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "G. V. Rao(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 632",
        "name": "Advanced Concrete Design",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dhiman Basu(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 636",
        "name": "Traffic and Roadway Engineering",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sushobhan Sen(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CE 636 2026-27 Sem II Syllabus.docx"
      },
      {
        "code": "CE 639",
        "name": "AI for Civil Engineering",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Udit Bhatia(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CE 641",
        "name": "Management of Water Resources Systems (second half)",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharad Kumar Jain(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CE 643",
        "name": "Thermochemical Conversion of Different Wastes and Biomass",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhishek Singhal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 691-I",
        "name": "Special Topics in Civil Engineering: Design for Dynamic Loads",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manish Kumar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CE 691-V",
        "name": "Special Topics in Civil Engineering: Geotechnical Infrastructure Projects",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "S R Gandhi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan CE 691-V 27.pdf"
      },
      {
        "code": "CE 691-VII",
        "name": "Special Topics in Civil Engineering: Engineering practices in Drinking Water Treatment",
        "dept": "CE",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudhir Kumar Arora(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CG 506",
        "name": "Experimental Techniques in Cognitive Science",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Krishna Prasad Miyapuram(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CG 517",
        "name": "Introduction to Cognitive Linguistics",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jooyoung Kim(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CG 603",
        "name": "Perception and Attention",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Meera M. Sunny(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CG 605",
        "name": "Learning and Memory",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Leslee Lazar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CG 613",
        "name": "Analysis and Modelling of Locomotion (first half)",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vineet Vashista(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "AML Course Schedule Spring 2027.pdf"
      },
      {
        "code": "CG 614",
        "name": "Human Brain Mapping",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vaibhav Tripathi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CG 615",
        "name": "AI & Human Cognition",
        "dept": "CG",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Sabyasachi Shivkumar(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 001",
        "name": "Preparatory Course in Chemistry",
        "dept": "CH",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Biswajit Mondal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Courseplan.pdf"
      },
      {
        "code": "CH 203",
        "name": "Fundamentals and Applications of Spectroscopy",
        "dept": "CH",
        "level": "2nd Year",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sairam Swaroop Mallajosyula(I),Saumyakanti Khatua(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CH 203 Course plan"
      },
      {
        "code": "CH 301",
        "name": "Forensic Chemistry",
        "dept": "CH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bhaskar Datta(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CH 301 Course Plan"
      },
      {
        "code": "CH 503",
        "name": "Fundamentals of Analytical Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bhaskar Datta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 512",
        "name": "Reactions and Mechanisms in Organic Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Chandrakumar Appayee(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 522",
        "name": "Inorganic Chemistry Laboratory",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Biswajit Mondal(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "CH Lab"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "CH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan for CH 522_Inorganic Chemistry Lab_revised.pdf"
      },
      {
        "code": "CH 523",
        "name": "Organic Chemistry Laboratory",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Chandrakumar Appayee(L)",
        "slots": [
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "CH Lab"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "CH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 524",
        "name": "Analytical and Computational Chemistry Laboratory",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Anirban Mondal(L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "10/104,CH Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "10/104,CH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan CH524"
      },
      {
        "code": "CH 525",
        "name": "Physical Chemistry Laboratory",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Manisha Samanta(L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "CH Lab"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "CH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 526",
        "name": "Group Theory & Spectroscopy",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Partha Pratim Roy(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 527",
        "name": "Organometallic Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Iti Gupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CH 527 Course Plan"
      },
      {
        "code": "CH 529",
        "name": "AI in Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anirban Mondal(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan CH529"
      },
      {
        "code": "CH 602",
        "name": "Chemistry of Natural Products",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudipta Basu(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/10jP4VD8F9gygAXqQeLqttDeszfY7xFM_/view?usp=sharing"
      },
      {
        "code": "CH 615",
        "name": "Electrochemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Biswajit Mondal(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan for CH615_Electrochemistry.pdf"
      },
      {
        "code": "CH 628",
        "name": "Fluorescence Spectroscopy for Chemists and Biologists",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Venkata Sriram Kanvah Gundimeda(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 629",
        "name": "Medicinal Chemistry for Life",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sivapriya Kirubakaran(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 630",
        "name": "Catalytic Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudhanshu Sharma(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 632",
        "name": "Solid State Chemistry and Applications",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudhanshu Sharma(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 639",
        "name": "Advanced Main Group Chemistry",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Priyabrata Ghana(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CH 642",
        "name": "Non-linear Spectroscopy and its Applications",
        "dept": "CH",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemistry",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Partha Pratim Roy(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 205",
        "name": "Chemical Reaction Engineering - I",
        "dept": "CL",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kabeer Jasuja(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 314",
        "name": "Separation Processes - I",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Biswajit Saha(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 315",
        "name": "Process Dynamics and Control",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sai Praneet Batchu(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 316",
        "name": "Separation Processes - II",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sameer V. Dalvi(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 317",
        "name": "Process Synthesis, Design, and Simulation",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Nitin U. Padhiyar(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 325",
        "name": "Transport Phenomena",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Pratyush Dayal(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 326",
        "name": "Integrated Chemical Engineering Lab-I",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-4.5-3",
        "credits": 3,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 4.5,
        "instructor": "Soumajit Dutta(L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "CL Lab"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "CL Lab"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lab",
            "venue": "CL Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 327",
        "name": "Integrated Chemical Engineering Lab-II",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Kaustubh S Rane(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "CL Lab"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "CL Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 428",
        "name": "Quality Control in the Chemical and Pharmaceutical Industry",
        "dept": "CL",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kaustubh S Rane(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "tutorial",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 605",
        "name": "Colloidal Domain: Where Science Meets Engineering",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prachi Thareja(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan CL 605"
      },
      {
        "code": "CL 627",
        "name": "Particulate Solids: Processing & Surface Engineering",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Chinmay Ghoroi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 629",
        "name": "Fundamentals of Aerosol Science",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sameer Patel(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 630",
        "name": "Catalyst Design for Heterogeneous Reactions",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abinaya Sampath(I)",
        "slots": [
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CL 633",
        "name": "Applications of AI in ChE",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Nitin U. Padhiyar(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CL 634",
        "name": "Statistical Mechanics of Liquids",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kaustubh S Rane(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "tutorial",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "CL 635",
        "name": "Integrated Principles of Chemical Engineering",
        "dept": "CL",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Karthik Subramaniam Pushpavanam(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 201",
        "name": "Theory of Computing",
        "dept": "CS",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Balagopal Komarath(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre,11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 203",
        "name": "Software Tools & Techniques for AI",
        "dept": "CS",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Nipun Batra(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lab",
            "venue": "10/105,Jasubhai Auditorium"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lab",
            "venue": "10/105,Jasubhai Auditorium"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 303",
        "name": "Mathematical Foundations for AI",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Nirmal Kumar Sancheti(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "tutorial",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1JERVM9wwvgMfHManQParswv-HwbO1uNhAUr4u0PoeuE/edit?usp=sharing"
      },
      {
        "code": "CS 327",
        "name": "Compilers",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Shouvick Mondal(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lab",
            "venue": "10/203,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CS 431",
        "name": "Computer and Network Security",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhishek Bichhawat(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CS 432",
        "name": "Database",
        "dept": "CS",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Yogesh Kumar Meena(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 607",
        "name": "Combinatorics with Applications in Computer Science",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jyothi Krishnan(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Combinatorics in CS Course Plan"
      },
      {
        "code": "CS 614",
        "name": "Advanced Algorithms",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Bireswar Das(I),Manoj D Gupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 616",
        "name": "Distributed Systems and Cloud Computing",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Sameer Gundurao Kulkarni(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "CS 617",
        "name": "Computational Complexity Theory",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Balagopal Komarath(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "CS 621",
        "name": "Ethics of AI",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manisha Padala(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Website"
      },
      {
        "code": "CS 691-XIV",
        "name": "Special Topics in Computer Science: Usable Privacy and Security",
        "dept": "CS",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhishek Bichhawat(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://sites.google.com/iitgn.ac.in/cs-691-ups/home"
      },
      {
        "code": "CS XXX",
        "name": "Discipline Elective",
        "dept": "CS",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-nan",
        "credits": NaN,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 224",
        "name": "Power Systems",
        "dept": "EE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Naran M. Pindoriya(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/102,7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 225",
        "name": "Unveiling the Semiconductor World",
        "dept": "EE",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-0-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Nihar Ranjan Mohapatra(I)",
        "slots": [
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 226",
        "name": "Semiconductor Devices",
        "dept": "EE",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Nihar Ranjan Mohapatra(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "tutorial",
            "venue": "Jayshree S Sheth Learning Theatre,7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 227",
        "name": "CMOS Circuit Design",
        "dept": "EE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Joycee M. Mekie(I+T+L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "tutorial",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 323",
        "name": "Digital Signal Processing",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Himanshu Shekhar(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 341",
        "name": "Communication Systems",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kartik Patel(I+T),Raghunandan M. Rao(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "tutorial",
            "venue": "Surendra C Sheth Learning Theatre,10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 433",
        "name": "Principles of Digital Communcations",
        "dept": "EE",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Raghunandan M. Rao(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 609",
        "name": "Advanced Signal Processing",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Nithin V. George(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 618",
        "name": "Microelectronics Lab",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sandip Lashkare(L)",
        "slots": [
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 619",
        "name": "Special Electrical Machines",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ragavan K.(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Special Electrical Machines"
      },
      {
        "code": "EE 629",
        "name": "Power Electronic Converters",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "S. Rajendran(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "tutorial",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 652",
        "name": "IC Design Laboratory",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Joycee M. Mekie(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "10/105"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "10/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 653",
        "name": "Analog IC Design Lab",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Madhav K. Pathak(L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lab",
            "venue": "10/104"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lab",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 657",
        "name": "VLSI System Design",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dinesh Kumar Sharma(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EE 657 course-info.pdf"
      },
      {
        "code": "EE 658",
        "name": "Memory Device Technologies and Applications",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Tarun Kumar Agarwal(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 660",
        "name": "Power Management IC Design",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Madhav K. Pathak(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 665",
        "name": "Advanced Radiating Systems",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Kamla Prasan Ray(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course_Plan"
      },
      {
        "code": "EE 666",
        "name": "Fundamentals of Wireless Localization",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Raghunandan M. Rao(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 668",
        "name": "Smart Power Distribution System",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Naran M. Pindoriya(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 669",
        "name": "Advanced Semiconductor Devices",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sandip Lashkare(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EE 670",
        "name": "AI for Electrical Engineering",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Uttama Lahiri(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EE 691-V",
        "name": "Special Topics in Electrical Engineering: Regulation of Electric Sector",
        "dept": "EE",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anand Kumar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EH 301",
        "name": "Field Practices in Earth System Sciences",
        "dept": "EH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "0-0-0-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pankaj Khanna(I+L)",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "EH 402",
        "name": "Human Evolution",
        "dept": "EH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharada C. V.(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "EH 602",
        "name": "River Morphology and Ecology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vikrant Jain(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EH 604",
        "name": "Quantitative Geomorphology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Rishi Narain Singh(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EH604_QG.pdf"
      },
      {
        "code": "EH 610",
        "name": "Engineering Seismology and Seismic Hazard Analysis",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Utsav Mannu(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EH610_Course_Plan"
      },
      {
        "code": "EH 611",
        "name": "Near Surface Geophysics",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Utsav Mannu(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EH611_Course_Plan"
      },
      {
        "code": "EH 612",
        "name": "Ocean and Global Change",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pankaj Khanna(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "10/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EH 613",
        "name": "Carbonate Sedimentology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Pankaj Khanna(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "EH 621",
        "name": "Climate of the Past",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sonal Khanolkar(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lab",
            "venue": "7/205"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lab",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "EH 621.pdf"
      },
      {
        "code": "EH 622",
        "name": "Fluid flow and reactions in reservoir rocks",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Achyut Mishra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Fluid flow and reactions in reservoir rocks_shared.pdf"
      },
      {
        "code": "EH 629",
        "name": "Ceramics in Archaeology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "V.N. Prabhakar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EH 630",
        "name": "Harappan Civilization",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "V.N. Prabhakar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EH 632",
        "name": "Fundamentals of Structural Geology",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Manab Mukherjee(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "EH Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "EH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "EH 636",
        "name": "Human Evolution",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharada C. V.(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "EH 637",
        "name": "AI/ML in Earth Sciences",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Achyut Mishra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "10/203"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lab",
            "venue": "10/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "AI-ML for Earth Sciences_shared.pdf"
      },
      {
        "code": "EH 691-II",
        "name": "Special Topics in Earth Sciences: Atmospheric Physics",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prem Chand Pandey(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Content"
      },
      {
        "code": "EH 691-X",
        "name": "Special Topics in Earth Sciences: Interpreting Animals in the Human Past",
        "dept": "EH",
        "level": "Postgraduate",
        "category": "Additional Courses: Earth Sciences",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharada C. V.(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 114 (E)",
        "name": "Probability, Statistics, and Data Visualization",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Mayank Singh(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "10/104,Jasubhai Auditorium"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 114 (H)",
        "name": "Probability, Statistics, and Data Visualization",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Mayank Singh(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "10/104,10/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 116 (E)",
        "name": "Principles and Applications of Electrical Engineering",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-1-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Ravi S. Hegde(I+L),Arup Lal Chakraborty(T+L),Raghunandan M. Rao(T+L),Kamla Prasan Ray(T+L),Manuj Singh(T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "tutorial",
            "venue": "7/101,7/206,7/103,7/107,7/110,7/207,7/204"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "EE Lab"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lab",
            "venue": "EE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 116 (H)",
        "name": "Principles and Applications of Electrical Engineering",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-1-1.5-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Dinesh Kumar Sharma(I),Kamla Prasan Ray(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "tutorial",
            "venue": "7/106,7/202,7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 117 (E)",
        "name": "The World of Engineering",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "TBD5(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "Jasubhai Auditorium"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 117 (H)",
        "name": "The World of Engineering",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "TBD6(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 119 (E)",
        "name": "Principles of Artificial Intelligence",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-3-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Anirban Dasgupta(I),Krishna Prasad Miyapuram(I),Anup Kalbalia(L),Arjun Arul(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "10/103,10/104,Harsha Patel Learning Theatre"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "10/103,10/104,Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 119 (H)",
        "name": "Principles of Artificial Intelligence",
        "dept": "ES",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1.5-0-3-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Anirban Dasgupta(I),Krishna Prasad Miyapuram(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 211",
        "name": "Thermodynamics",
        "dept": "ES",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "2-1-0-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Abinaya Sampath(I+T),Uddipta Ghosh(T),Soumajit Dutta(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "10/103"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre,7/106,7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 212",
        "name": "Fluid Mechanics",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Subhasish Dey(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 214",
        "name": "Discrete Mathematics",
        "dept": "ES",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Manoj D Gupta(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "tutorial",
            "venue": "Surendra C Sheth Learning Theatre,7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 221",
        "name": "Mechanics of Solids",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Ravi Sastri Ayyagari(I+T),Vinod Ramakrishanan(T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/102,7/105,7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 242",
        "name": "Data Structures and Algorithms I",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Nirmal Kumar Sancheti(I),Anup Kalbalia(L),Arjun Arul(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "10/203,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 243",
        "name": "Biology for Engineers",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Rohil Jain(I+T),Ashutosh Srivastava(I+T),Subramanian Sankaranarayanan(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/101,7/210,7/104,7/105,7/201,7/204,7/205,7/106,7/202,7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 245",
        "name": "Control Systems",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "S. Rajendran(I+T),Ragavan K.(T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "tutorial",
            "venue": "7/202,7/108,7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 246",
        "name": "Vacuum Technology Laboratory",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Emila Panda(L)",
        "slots": [
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lab",
            "venue": "10/103,MSE Lab"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "10/103,MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 247",
        "name": "Integrated Circuit Fabrication Processes",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anagh Bhaumik(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 248",
        "name": "Introduction to Data Structures and Algorithms",
        "dept": "ES",
        "level": "2nd Year",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "1.5-0-3-3",
        "credits": 3,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Anup Kalbalia(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lab",
            "venue": "10/203"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "10/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://anup.github.io/courses/es248-2026-27-sem2/course-plan/"
      },
      {
        "code": "ES 301",
        "name": "Data Structures and Algorithms II",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Arjun Arul(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre,7/205,7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 336",
        "name": "Computer Organization & Architecture",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Adithya Kumar(I+T),Joycee M. Mekie(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "tutorial",
            "venue": "10/103"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "tutorial",
            "venue": "10/103"
          },
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lab",
            "venue": "Jayshree S Sheth Learning Theatre,Surendra C Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 337",
        "name": "Energy Systems",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-3",
        "credits": 3,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Atul Bhargav(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 338",
        "name": "Process Data Analytics, Optimization, and Control",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Hari Sai Ganesh(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 339",
        "name": "Integrated Circuit Fabrication Lab",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-3-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Sandip Lashkare(L),Anagh Bhaumik(L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lab",
            "venue": "5/202"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lab",
            "venue": "5/202"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "5/202"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 404",
        "name": "Networks and Complex Systems",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Udit Bhatia(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/207,7/110"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/207,7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 415",
        "name": "Nature-inspired Materials Design",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Raghavan Ranganathan(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 418",
        "name": "Financial Modeling and Engineering",
        "dept": "ES",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Mithun Radhakrishna(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "18:30",
            "end": "19:50",
            "slot_code": "EV1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Wednesday",
            "start": "18:30",
            "end": "19:50",
            "slot_code": "EV2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 613",
        "name": "Modern Control Theory",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Madhu Vadali(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 622",
        "name": "Finite Element Methods",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Civil Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sushobhan Sen(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "ES 622 Syllabus 2026-27 Sem II.docx"
      },
      {
        "code": "ES 623",
        "name": "Biomolecular Materials Science",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhijit Mishra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 625",
        "name": "Optical Communications",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Manuj Singh(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 632",
        "name": "Energy Systems",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Atul Bhargav(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 641",
        "name": "Electronic Instrumentation",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Uttama Lahiri(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 642",
        "name": "Control of Nonlinear Dynamical Systems",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Harish Palanthandalam-Madapusi(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 648",
        "name": "Nonlinear Dynamics and Vibrations",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "K.R. Jayaprakash(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "13/125"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "13/125"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 655",
        "name": "Medical Imaging Systems",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Himanshu Shekhar(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 658",
        "name": "Molecular Simulations \u2013 Theory and Applications",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mithun Radhakrishna(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "tutorial",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 663",
        "name": "Smart Renewable Energy Systems",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pallavi Bharadwaj(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 665",
        "name": "Advanced Transportation Electrification Technology",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pallavi Bharadwaj(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 667",
        "name": "Deep Learning",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anirban Dasgupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 670",
        "name": "Matrix Methods for Signal Processing, Data Science, and Machine Learning",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Computer Science and Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Shanmuganathan Raman(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 671",
        "name": "Mechanics of Composite Materials",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Harini Subramanian(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ES 672",
        "name": "Semiconductor Packaging",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "2-0-3-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Tarun Kumar Agarwal(I+L),Pradipta Ghosh(L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "13/302"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lab",
            "venue": "13/302"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES 674",
        "name": "Process Data Analytics, Optimization, and Control",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Chemical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Hari Sai Ganesh(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/109"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "ES 675",
        "name": "Photonics \u2013 Principles and Applications",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Electrical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arup Lal Chakraborty(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "ES 675 course plan"
      },
      {
        "code": "ES 691-I",
        "name": "Special Topics Engineering Sciences: Computational Principles of Intelligent Behavior",
        "dept": "ES",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sabyasachi Shivkumar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ES XXX",
        "name": "Science Basket Course",
        "dept": "ES",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-4",
        "credits": 4,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 501",
        "name": "Aarohan (For newly joined students in Dec 2026: MSc and MA)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Orientation Programme: ALL New Postgraduate Students",
        "ltpc": "0-0-0-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 601",
        "name": "Aarohan (For newly joined students in Dec 2026: MTech, PGDIIT and PhD)",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Orientation Programme: ALL New Postgraduate Students",
        "ltpc": "0-0-0-2",
        "credits": 2,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 602 (CG)",
        "name": "Writing",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Additional Courses: Cognitive Science",
        "ltpc": "1-0-3-4",
        "credits": 4,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Leslee Lazar(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "tutorial",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "FP 602 (PH)",
        "name": "Writing",
        "dept": "FP",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "1-0-3-4",
        "credits": 4,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Krista R. Khiangte(I+L),Abhisek Samanta(L)",
        "slots": [
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lab",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lab",
            "venue": "Jayshree S Sheth Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "GE 101",
        "name": "General Education I",
        "dept": "GE",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBD3(I),TBD4(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "Central Arcade,Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "Central Arcade,Jagdish Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 001",
        "name": "Preparatory Course in English",
        "dept": "HS",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Aditi Kothiyal(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 103",
        "name": "French Studies",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Alliance Francois(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 111",
        "name": "Urdu script and poetry",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mohd. Mubashshir Ahsan(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "HS 111 \u2013 Urdu Script & Poetry.pdf"
      },
      {
        "code": "HS 112",
        "name": "Urdu poetry interpretation",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mohd. Mubashshir Ahsan(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "HS 112 \u2013 Urdu Poetry Interpretation.pdf"
      },
      {
        "code": "HS 152",
        "name": "Japanese Language for Beginners",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sweta Mistry(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "Harsha Patel Learning Theatre"
          },
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "tutorial",
            "venue": "Harsha Patel Learning Theatre"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "HS 152 Course Plan"
      },
      {
        "code": "HS 153",
        "name": "Advance Japanese Learning",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Sweta Mistry(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "11/205"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "tutorial",
            "venue": "11/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "HS 153 Course Plan"
      },
      {
        "code": "HS 154",
        "name": "Mandarin for Beginners",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Hao Tsung Kao(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 155",
        "name": "Mandarin for Beginners - II",
        "dept": "HS",
        "level": "1st Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Hao Tsung Kao(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 192",
        "name": "Introduction to writing II",
        "dept": "HS",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "1-3-0-2",
        "credits": 2,
        "lecture_hrs": 1,
        "tutorial_hrs": 3,
        "lab_hrs": 0,
        "instructor": "Jooyoung Kim(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "tutorial",
            "venue": "7/101,7/102,7/103,7/104,7/201,7/207,7/208,7/209,11/101,Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "tutorial",
            "venue": "7/101,7/102,7/103,7/104,7/201,7/207,7/208,7/209,11/101,Jasubhai Auditorium"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 223",
        "name": "Sanskrit Literature",
        "dept": "HS",
        "level": "2nd Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Mana Apoorva Shah(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://docs.google.com/document/d/1i4P36_eveBMGxT7-sSArCR7elesAUkXS/edit?usp=sharing&ouid=111070062818269259582&rtpof=true&sd=true"
      },
      {
        "code": "HS 491-III",
        "name": "Special Topics in HSS: Storytelling for the Digital Era",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arnapurna Rath(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 491-XI",
        "name": "Special Topics in HSS: Understanding and Designing Comics and Graphic Novels",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Argha Manna(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Link"
      },
      {
        "code": "HS 491-XIII",
        "name": "Special Topics in HSS:  Drawing Connections: Environmental Perception and Visual Anthropology",
        "dept": "HS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Suman Choudhury(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1M8JvPnK1YiUbTV505qcp13V79_yUM38D/view?usp=drivesdk"
      },
      {
        "code": "HS 513",
        "name": "Perspectives in History",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Madhumita Sengupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Perspectives Class schedule.docx"
      },
      {
        "code": "HS 517",
        "name": "Literary Experiment in European Modernism",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Arka Chattopadhyay(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "10/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 521",
        "name": "Development Economics",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Deepak Singhania(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 635",
        "name": "India Through the Writer\u2019s Eye",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sharmita Lahiri(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 642",
        "name": "Structures and Hydrology in Ancient India",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Alok Kumar Kanungo(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 649",
        "name": "Public Policy and its Impact Evaluation",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Deepak Singhania(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "tutorial",
            "venue": "10/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 650",
        "name": "Critical Perspectives in Anthropology",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ambika Aiyadurai(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "HS650 syllabus 2026.docx"
      },
      {
        "code": "HS 655",
        "name": "Academic Communication: Argumentation and Reasoning",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jooyoung Kim(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 656",
        "name": "Ethnoarchaeology",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Alok Kumar Kanungo(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "HS 657",
        "name": "Mixed Methods in Research",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Aditi Kothiyal(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 658",
        "name": "Environmental Economics and Natural Resource Management",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Praharsh M. Patel(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS 691",
        "name": "Special Topics in Humanities and Social Sciences",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Madhumita Sengupta(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://iitgnacin-my.sharepoint.com/:w:/g/personal/madhumitasg_iitgn_ac_in/cQoLFAzds-A9Rphu_JJIM4GcEgUCsvklPqOhLJZbG4Y1w4hE3g"
      },
      {
        "code": "HS 691-IX",
        "name": "Special Topics in HSS: Decolonizing Social Sciences",
        "dept": "HS",
        "level": "Postgraduate",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Tanka Bahadur Subba(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "HS XXX",
        "name": "HSS Elective",
        "dept": "HS",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "nan-nan-nan-nan",
        "credits": NaN,
        "lecture_hrs": NaN,
        "tutorial_hrs": NaN,
        "lab_hrs": NaN,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 102/104/106\nIN 107/108/110",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "1st Year",
        "category": "Viva Voce/ Group Discussion",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 502",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "Postgraduate",
        "category": "Viva Voce/ Group Discussion",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "IN 602",
        "name": "Comprehensive Viva Voce",
        "dept": "IN",
        "level": "Postgraduate",
        "category": "Viva Voce/ Group Discussion",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 104 (E)",
        "name": "Ordinary Differential Equations (first half)",
        "dept": "MA",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-1.5-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Chetan Pahlajani(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/101,7/210,7/103,7/104,7/105,7/201,7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 104 (H)",
        "name": "Ordinary Differential Equations (first half)",
        "dept": "MA",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "3-1.5-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Tanya Kaushal Srivastava(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "Jagdish Patel Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "tutorial",
            "venue": "7/205,7/206,7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 203",
        "name": "Numercial Methods (second half)",
        "dept": "MA",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Arnab Saha(I),Madhu Gupta(T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "Jasubhai Auditorium"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "tutorial",
            "venue": "7/101,7/210,7/103,7/104,7/105,7/201,7/204,7/205,7/202,7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 204",
        "name": "Partial Differential Equations (second half)",
        "dept": "MA",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1.5-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Rohit Kumar Mishra(I),Madhu Gupta(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 502",
        "name": "Complex Analysis",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Md Hasan Ali Biswas(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 507",
        "name": "Ordinary Differential Equations",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Bipul Saurabh(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 606",
        "name": "Differential Topology",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sanjaykumar Hansraj Amrutiya(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "tutorial",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 607",
        "name": "Graph Theory and Applications",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Projesh Nath Choudhury(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 622",
        "name": "Measure Theory",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Gadadhar Misra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 625",
        "name": "Stochastic Differential Equations",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Chetan Pahlajani(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 626",
        "name": "Functional Analysis",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Indranath Sengupta(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 628",
        "name": "Algebra II",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Sudeshna Roy(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "Jayshree S Sheth Learning Theatre"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "tutorial",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 629 (A)",
        "name": "Real Analysis of Several Variables",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Indranath Sengupta(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "tutorial",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 633",
        "name": "Theory of Partitions",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Atul Abhay Dixit(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course plan"
      },
      {
        "code": "MA 634",
        "name": "Algebraic Number Theory",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Akshaa Vatwani(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MA 637",
        "name": "Numerical Analysis and Computing",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Abhinav Jha(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "10/203"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 639",
        "name": "Matrix Analysis",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Projesh Nath Choudhury(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 641",
        "name": "Nonlinear Functional Analysis",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jagmohan Tyagi(I)",
        "slots": [
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/108"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MA 647",
        "name": "Introduction to Algebraic Geometry",
        "dept": "MA",
        "level": "Postgraduate",
        "category": "Additional Courses: Mathematics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Jugal K. Verma(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "tutorial",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "ME 208",
        "name": "Vibrations",
        "dept": "ME",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Harish Palanthandalam-Madapusi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "tutorial",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 334",
        "name": "Heat and Mass Transfer",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-1-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 1,
        "instructor": "Atul Bhargav(I+L),Lokesh Malik(T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "tutorial",
            "venue": "10/203,10/204"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "10/203,10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 335",
        "name": "Synthesis and Analysis of Mechanisms",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-0-1-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 0,
        "lab_hrs": 1,
        "instructor": "Vineet Vashista(I+T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/208"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "Makers Bhavan"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Schedule.pdf"
      },
      {
        "code": "ME 337",
        "name": "Mechanical Systems Design",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-0-3",
        "credits": 3,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prabhat Munshi(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 362",
        "name": "Introduction to Manufacturing Systems and Metrology",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "2-0-1.5-3",
        "credits": 3,
        "lecture_hrs": 2,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "TBD7(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 451",
        "name": "Medical Device: Design & Innovation",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "1.5-1.5-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 1.5,
        "lab_hrs": 3,
        "instructor": "Rohil Jain(I+T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "tutorial",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "7/202"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 462",
        "name": "Integrated Design and Manufacturing",
        "dept": "ME",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "1.5-0-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Rakesh Singhai(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "7/107"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 606",
        "name": "Combustion",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Dilip Srinivas Sundaram(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/103"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/103"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 628",
        "name": "Advanced Fluid Mechanics",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Vinod Narayanan(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/102"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 645",
        "name": "Convective Heat Transfer",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-1-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1,
        "instructor": "Soumyadip Sett(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "10/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 649",
        "name": "Mathematical Tools for Mechanical Engineers-II",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Uddipta Ghosh(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "tutorial",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 651",
        "name": "Medical Device: Design & Innovation",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "1.5-1.5-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 1.5,
        "lab_hrs": 3,
        "instructor": "Rohil Jain(I+T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "7/109"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "tutorial",
            "venue": "7/109"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "7/202"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 691-X",
        "name": "Special Topics in Mechanical Engineering: Mechanics of Elastic Rods",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Harmeet Singh(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "ME 691-XX",
        "name": "Special Topics in Mechanical Engineering: Introduction to Conduction and Radiation Heat Transfer",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1.5-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1.5,
        "lab_hrs": 0,
        "instructor": "Lokesh Malik(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "11/101"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "11/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan (ME 691-XX)"
      },
      {
        "code": "ME 691-XXIV",
        "name": "Special Topics in Mechanical Engineering: Energy Methods in Solid Mechanics",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Harmeet Singh(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "ME 691-XXV",
        "name": "Special Topics in Mechanical Engineering: Mechanics of Viscoelastic Materials",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Harini Subramanian(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "ME 691-XXVI",
        "name": "Special Topics in Mechanical Engineering: Stress Waves in Solids",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vinod Ramakrishanan(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/101"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 692-IX",
        "name": "Special Topics in Mechanical Engineering: Rotary Wing Vehicle Aerodynamics and Design\n(second half)",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "1-0-3-2",
        "credits": 2,
        "lecture_hrs": 1,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Dhwanil Shukla(I+L)",
        "slots": [
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/203"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "ME Lab"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lab",
            "venue": "ME Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "ME 692-XII",
        "name": "Special Topics in Mechanical Engineering: Battery Thermal Management (first half)",
        "dept": "ME",
        "level": "Postgraduate",
        "category": "Additional Courses: Mechanical Engineering",
        "ltpc": "3-0-0-2",
        "credits": 2,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Soumyadip Sett(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MS 491-XVII",
        "name": "Special Topics in Management: Organizational Psychology",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ramachandran Veetikazhi(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1VW73IbFAZEAqkJsXpVlPvtY7gp0i4fOj/view?usp=drivesdk"
      },
      {
        "code": "MS 491-XVIII",
        "name": "Special Topics in Management: Comprehensive Business Ethics & Responsible Leadership",
        "dept": "MS",
        "level": "3rd/4th Year",
        "category": "Additional Courses HSS, MS, Design, IN",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ramachandran Veetikazhi(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "https://drive.google.com/file/d/1wai4pl3eMSQ4VEcRilHe9nqQDo__BjKg/view?usp=drivesdk"
      },
      {
        "code": "MSE 205",
        "name": "Mechanical Behavior of Materials",
        "dept": "MSE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Avinash Hariharan(I+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 207",
        "name": "Structure of Materials",
        "dept": "MSE",
        "level": "2nd Year",
        "category": "First Year (2026)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Satyakam Kar(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "tutorial",
            "venue": "7/101"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "MSE 210",
        "name": "Microstructural Engineering",
        "dept": "MSE",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Anagh Bhaumik(I+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 312",
        "name": "Materials and Environment",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "1.5-0-0-2",
        "credits": 2,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pradipta Ghosh(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 315",
        "name": "Introduction to Computational Materials Engineering",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Sesha Sai Behara(I+T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "tutorial",
            "venue": "7/203"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 316",
        "name": "Corrosion and Degradation of Materials",
        "dept": "MSE",
        "level": "3rd/4th Year",
        "category": "Second Year (2025)",
        "ltpc": "2-1-1.5-4",
        "credits": 4,
        "lecture_hrs": 2,
        "tutorial_hrs": 1,
        "lab_hrs": 1.5,
        "instructor": "Amit Arora(I+T+L)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "tutorial",
            "venue": "7/110"
          },
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 605",
        "name": "Biomaterials for Tissue Regeneration",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Superb Kumar Misra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 621",
        "name": "Process Plant Design \u2013 How to Set Up a Process Industry",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "S.P. Mehrotra(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/106"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/106"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan.pdf"
      },
      {
        "code": "MSE 626",
        "name": "Light Metal Alloys for Automotive Industry",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Amit Arora(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 630",
        "name": "Kinetics of Materials",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhay Raj Singh Gautam(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/105"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/105"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 633",
        "name": "Transmission Electron Microscopy",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-3-5",
        "credits": 5,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 3,
        "instructor": "Prafull Pandey(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lab",
            "venue": "MSE Lab"
          },
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lab",
            "venue": "MSE Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 634",
        "name": "Semiconductor Materials and Fabrication Process",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anagh Bhaumik(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "11/102"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "lecture",
            "venue": "11/102"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 635",
        "name": "Advanced Alloy Design and Processing",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Prafull Pandey(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 637",
        "name": "Tribology",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Sriharitha Rowthu(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/201"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MSE 638",
        "name": "Surface Wettability and Adhesion",
        "dept": "MSE",
        "level": "Postgraduate",
        "category": "Additional Courses: Materials Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sriharitha Rowthu(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "N2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "MTE 601",
        "name": "Advanced Steel Design",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Srinivasan Chandrasekaran(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "MTE 604",
        "name": "Marine Hydrodynamics",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBD2(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "7/107"
          },
          {
            "day": "Thursday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L2",
            "type": "lecture",
            "venue": "7/107"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "MTE 606",
        "name": "Maritime Logistics",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBD1(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lecture",
            "venue": "7/104"
          },
          {
            "day": "Friday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J2",
            "type": "lecture",
            "venue": "7/104"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "MTE 609",
        "name": "Marine Renewable Energy",
        "dept": "MTE",
        "level": "Postgraduate",
        "category": "Additional Courses: Maritime Engineering",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Srinivasan Chandrasekaran(I+T)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "course plan"
      },
      {
        "code": "PE 102",
        "name": "Physical Education",
        "dept": "PE",
        "level": "1st Year",
        "category": "First Year (2026)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 104",
        "name": "Physical Education",
        "dept": "PE",
        "level": "1st Year",
        "category": "Second Year (2025)",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 500",
        "name": "Physical Education (Msc and MA students)",
        "dept": "PE",
        "level": "Postgraduate",
        "category": "Additional Courses: Physical Education for Postgraduate Students",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PE 600",
        "name": "Physical Education (M Tech, M Des, and PhD students)",
        "dept": "PE",
        "level": "Postgraduate",
        "category": "Additional Courses: Physical Education for Postgraduate Students",
        "ltpc": "0-0-0-0",
        "credits": 0,
        "lecture_hrs": 0,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "TBA",
        "slots": [],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 001",
        "name": "Preparatory Course in Physics",
        "dept": "PH",
        "level": "1st Year",
        "category": "Preparatory Courses",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Baradhwaj Colleppa(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Wednesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "A2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 201",
        "name": "Introduction to Electrodynamics",
        "dept": "PH",
        "level": "2nd Year",
        "category": "Second Year (2025)",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Rusa Mandal(I+T),Vinod Chandra(T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P2",
            "type": "lecture",
            "venue": "Surendra C Sheth Learning Theatre"
          },
          {
            "day": "Friday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B2",
            "type": "tutorial",
            "venue": "7/208,7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 204",
        "name": "Quantum Technologies - Applications",
        "dept": "PH",
        "level": "2nd Year",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Prasanna Venkatesh Balasubramanian(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "tutorial",
            "venue": "7/201"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 409",
        "name": "Introduction to Astronomy and Space science",
        "dept": "PH",
        "level": "3rd/4th Year",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Anand Sankar Sengupta(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/202"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 504",
        "name": "Quantum Mechanics II",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Arpan Bhattacharyya(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "10/102"
          },
          {
            "day": "Wednesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "H2",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 506",
        "name": "Methods of Experimental Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "1.5-1.5-3-4",
        "credits": 4,
        "lecture_hrs": 1.5,
        "tutorial_hrs": 1.5,
        "lab_hrs": 3,
        "instructor": "Chandan Kumar(I+T+L)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/107, PH Lab"
          },
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/107, PH Lab"
          },
          {
            "day": "Tuesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "J1",
            "type": "lab",
            "venue": "PH Lab"
          },
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lab",
            "venue": "PH Lab"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 507",
        "name": "Statistical Mechanics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Krishna Kanti Dey(I+T)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/108"
          },
          {
            "day": "Tuesday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "B1",
            "type": "tutorial",
            "venue": "7/208"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 513",
        "name": "Electronic Devices and Digital Systems for Physicists",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Priya Tiwari(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/204"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 514",
        "name": "AI in Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-1.5-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 1.5,
        "instructor": "Naveen Sisodia(I+L)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M1",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Friday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "M2",
            "type": "lecture",
            "venue": "7/209"
          },
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lab",
            "venue": "7/209"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 607",
        "name": "Topics in Quantum and Statistical Mechanics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Urjit A. Yajnik(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "P1",
            "type": "lecture",
            "venue": "7/206"
          },
          {
            "day": "Monday",
            "start": "17:00",
            "end": "18:20",
            "slot_code": "H1",
            "type": "lecture",
            "venue": "7/206"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 612",
        "name": "Quantum Field Theory II",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-1-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 1,
        "lab_hrs": 0,
        "instructor": "Baradhwaj Coleppa(I+T)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "D2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": ""
      },
      {
        "code": "PH 615",
        "name": "Physics of Two-dimensional Materials",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Gopinadhan Kalon(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I1",
            "type": "lecture",
            "venue": "7/207"
          },
          {
            "day": "Wednesday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "I2",
            "type": "lecture",
            "venue": "7/207"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CoursePlan"
      },
      {
        "code": "PH 616",
        "name": "Quantum Optics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Ravinder Rupchand Puri(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "K1",
            "type": "lecture",
            "venue": "11/204"
          },
          {
            "day": "Thursday",
            "start": "14:00",
            "end": "15:20",
            "slot_code": "K2",
            "type": "lecture",
            "venue": "11/204"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Quantum Optics Course Plan"
      },
      {
        "code": "PH 644",
        "name": "Tools of Experimental Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Rupak Banerjee(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F1",
            "type": "lecture",
            "venue": "7/110"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "7/110"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 647",
        "name": "Particle Physics and Gauge Theories",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Pinaki Banerjee(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "15:30",
            "end": "16:50",
            "slot_code": "L1",
            "type": "lecture",
            "venue": "5/202"
          },
          {
            "day": "Thursday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "F2",
            "type": "lecture",
            "venue": "5/202"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Particle Physics & Gauge Theories"
      },
      {
        "code": "PH 649",
        "name": "Advanced General Relativity",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Sudipta Sarkar(I)",
        "slots": [
          {
            "day": "Wednesday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E1",
            "type": "lecture",
            "venue": "7/205"
          },
          {
            "day": "Friday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "E2",
            "type": "lecture",
            "venue": "7/205"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan"
      },
      {
        "code": "PH 650",
        "name": "Group Theory for Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Vinod Chandra(I)",
        "slots": [
          {
            "day": "Tuesday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G1",
            "type": "lecture",
            "venue": "13/124"
          },
          {
            "day": "Friday",
            "start": "11:30",
            "end": "12:50",
            "slot_code": "G2",
            "type": "lecture",
            "venue": "13/124"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "Course Plan:PH 650"
      },
      {
        "code": "PH 653",
        "name": "Advanced Condensed Matter Physics",
        "dept": "PH",
        "level": "Postgraduate",
        "category": "Additional Courses: Physics",
        "ltpc": "3-0-0-4",
        "credits": 4,
        "lecture_hrs": 3,
        "tutorial_hrs": 0,
        "lab_hrs": 0,
        "instructor": "Abhisek Samanta(I)",
        "slots": [
          {
            "day": "Monday",
            "start": "10:00",
            "end": "11:20",
            "slot_code": "C1",
            "type": "lecture",
            "venue": "7/210"
          },
          {
            "day": "Thursday",
            "start": "08:30",
            "end": "09:50",
            "slot_code": "C2",
            "type": "lecture",
            "venue": "7/210"
          }
        ],
        "prereq": "",
        "remarks": "",
        "minor": "",
        "hss_bs": "",
        "course_plan": "CoursePlan_AdvCMP"
      }
    ]
  }
};

const DEFAULT_SEMESTER_ID = 'sem2';
const SEMESTER_VERSION = SEMESTER_DATA[DEFAULT_SEMESTER_ID]?.version || '2026-27';
let SEMESTER_COURSES = SEMESTER_DATA[DEFAULT_SEMESTER_ID]?.courses || [];
