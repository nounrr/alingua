export type Lang = 'en' | 'fr' | 'ar' | 'de';

export const isRtl = (lang: Lang) => lang === 'ar';

type Dict = Record<string, any>;

export const translations: Record<Lang, Dict> = {
  en: {
    app: { name: 'Alingua Academy' },
    loading: { loading: 'Loading...' },
    common: {
      back: 'Back',
      backToHome: 'Back to home',
      error: 'Error',
      notFound: 'Not Found',
      instructor: 'Instructor',
      unavailable: 'Unavailable',
      full: 'Full',
      inactive: 'Inactive',
      enroll: 'Enroll',
      close: 'Close',
      ok: 'OK',
      status: { pending: 'Pending', active: 'Active', cancelled: 'Cancelled' },
      pricePerMonth: '{{price}} MAD / month',
      monthsDuration: 'Months Duration',
      sessionsPerMonth: 'Sessions per Month',
      search: 'Search {{title}}...',
      loadingList: 'Loading {{title}}...'
    },
    courses: {
      inPerson: 'In-Person Courses',
      online: 'Online Courses',
      noneForQuery: 'No courses found for "{{q}}".',
      noneInCategory: 'No courses available in this category at the moment.',
      backToCourses: 'Back to Courses',
      backToAll: 'Back to All Courses',
      notFoundTitle: 'Course Not Found',
      notFoundBody: "Sorry, we couldn't find the course you were looking for.",
      scheduleGroups: 'Schedule & Groups'
    },
    revisionsPg: {
      title: 'Revision Sessions',
      searchPlaceholder: 'Search revision sessions...',
      loading: 'Loading revision sessions...',
      noneForQuery: 'No revision sessions found for "{{q}}".',
      noneAvailable: 'No revision sessions available at the moment.',
      backToRevisions: 'Back to Revisions',
      backToAll: 'Back to All Revisions',
      loadingOne: 'Loading revision...',
      notFoundTitle: 'Revision Not Found',
      notFoundBody: "Sorry, we couldn't find the revision session you were looking for.",
      scheduleEnrollment: 'Schedule & Enrollment',
      yourPaymentStatus: 'Your Payment Status'
    },
    install: {
      iosTitle: 'Install {{app}} on iPhone',
      iosIntro: 'Follow these steps to add the app to your home screen:',
          settings: 'Settings',
      iosSteps: [
        'Open this page in Safari (not in a third-party browser).',
        'Tap the Share button (the square with an up arrow).',
        'Scroll the share sheet and choose "Add to Home Screen".',
        'Tap "Add" in the top-right corner to confirm.'
      ],
      androidTitle: 'Install {{app}} on Android',
      androidIntro: "If your browser didn't show an install prompt, follow these manual steps:",
      androidSteps: [
        'Open this page in Google Chrome for best results.',
        'Tap the browser menu (three dots ⋮) in the top-right corner.',
        'Choose "Add to Home screen" or "Install app" from the menu.',
        'Tap "Add" to confirm; the app will appear on your home screen.'
      ],
      androidXiaomiNote: "Note: Xiaomi's built-in browser and some OEM browsers may not support automatic PWA installation. If you don't see \"Add to Home screen\", try opening this page in Google Chrome.",
      close: 'Close',
      notAvailable: 'Install not available on this browser/profile. Please check your browser settings or try from a supported browser (Chrome).',
      promptFailed: 'Install prompt failed: {{error}}'
    },
    landing: {
      title: 'Develop Your Skills',
      subtitle: 'Choose your learning method and start your journey today.',
      installButton: 'Install App',
      cards: {
        inPerson: {
          title: 'In-Person Courses',
          desc: 'Participate in interactive classes in our modern facilities with expert instructors.'
        },
        online: {
          title: 'Online Courses',
          desc: 'Learn at your own pace, wherever you are, with 24/7 access to our comprehensive resources.'
        },
        revisions: {
          title: 'Revision Sessions',
          desc: 'Prepare for your exams with targeted review sessions led by subject matter experts.'
        }
      }
    },
    testFinal: {
      hero: {
        titleMain: 'TestDaF ',
        titleHighlight: 'Exams',
        subtitle: "Don't miss the upcoming exam sessions!",
        ctaContact: 'Contact',
        ctaRegister: 'Register'
      },
      stats: {
        qualifiedTeachers: 'Qualified Teachers',
        highQualityCourses: 'High-quality language courses',
        interactiveMethods: 'Interactive teaching methods',
        trainedStudents: 'Students Trained',
        variedCourses: 'Varied courses',
        scheduleFlexibility: 'Flexible schedules'
      },
      exams: {
        title: 'Register for the upcoming exams!',
        loading: 'Loading...',
        invalidData: "Exams exist but 'final_exam_label' or 'final_exam_link' is missing.",
        none: 'No exams available',
        loadError: 'Failed to load exams'
      },
      cards: {
        testdaf: {
          title: 'Passport for Studies in Germany',
          subtitle: 'Recognized Certification:',
          bullet1: 'Level B2 – C1 CEFR.',
          bullet2: 'Recognized by all universities in Germany.'
        },
        onset: {
          title: 'Flexible Skills Assessment',
          subtitle: 'Adaptive online test:',
          bullet1: 'Evaluates reading and listening comprehension.',
          bullet2: 'Levels A2 to B2 CEFR.'
        },
        dmat: {
          title: 'Assess Your Potential for Master’s Studies',
          bullet1: 'Targeted evaluation for each discipline.',
          bullet2: 'Helps identify the most suitable candidates.'
        },
        testas: {
          title: 'Key to a Tailored University Path',
          bullet1: 'Facilitates access to German universities',
          bullet2: 'Boosts your admission chances'
        }
      },
      ctaSection: {
        title: 'Join our candidates today!',
        preparationCardTitle: 'Start your preparation today!',
        examCardTitle: 'Register for the exams!',
        prepareButton: 'Prepare',
        registerButton: 'Register'
      },
      footer: {
        description: 'Alingua Academy is dedicated to offering you high-quality language courses. Our programs are designed to be accessible and engaging, led by experienced instructors.',
        quickLinksTitle: 'Quick Links',
        contactTitle: 'Our Contact Details',
        addressLine1: 'Route des Abattoirs Résidence El Jawhara Tower 2nd Floor No.19',
        addressLine2: 'Av. Mohamed 5, Center d’Affaires Talha, Diour Marrakech',
        phone: '07 20 97 55 25',
        email: 'info@alingua.ma',
        bottomNote: 'Alingua Academy © Website developed by Go Brand, Digital Marketing Agency'
      }
    },
    components: {
      card: {
        learnMore: 'Learn more'
      }
    },
    auth: {
      loginTitle: 'Log In',
      email: 'Email',
      password: 'Password',
      submitLogin: 'Log In',
      submittingLogin: 'Signing in...',
      waitLogin: 'Please wait while we verify your credentials...',
      preloading: 'Loading data...',
      noAccount: "Don't have an account?",
      signUp: 'Sign up',
      resetTitle: 'Reset Password',
      resetIntro: "Enter your email address and we'll send you instructions to reset your password.",
      emailPlaceholder: 'you@example.com',
      cancel: 'Cancel',
      sendInstructions: 'Send Instructions',
      signupBannerTitle: 'Complete your profile to enroll',
      signupBannerAlt: 'Already have an account?',
      loginLink: 'Log in',
      signupTitle: 'Create Your Account',
      uploading: 'Uploading...',
      changePhoto: 'Change Photo',
      uploadPhoto: 'Upload Photo',
      removePhoto: 'Remove Photo',
      firstName: 'First Name',
      lastName: 'Last Name',
      dob: 'Date of Birth',
      nationalId: 'National ID Number',
      city: 'City',
      phone: 'Phone Number',
      emailAddress: 'Email Address',
      submitSignup: 'Create Account',
      creatingAccount: 'Creating Account...',
      uploadingPhoto: 'Uploading Photo...'
    },
    myEnrollments: {
      title: 'My Enrollments',
      loading: 'Loading enrollment data...',
      tabs: {
        inPerson: 'In-Person Courses',
        online: 'Online Courses',
        revisions: 'Revision Sessions'
      },
      emptyCategory: 'You have no enrollments in this category.',
      enrolledOn: 'Enrolled:',
      progress: 'Progress',
      paidCount: '{{paid}}/{{total}} Paid',
      pendingConfirmation: 'Enrollment is pending payment confirmation.',
      pendingFirstMonth: "Enrollment is pending first month's payment.",
      includesRegFee: '(Includes {{fee}} MAD registration fee)',
      uploadFailedTitle: 'Upload Failed',
      uploadSuccessTitle: 'Upload Successful',
      uploadNoPending: 'No pending payment found for this enrollment.',
      uploadSuccessMessage: 'Payment proof "{{file}}" uploaded successfully! Your payment is now pending confirmation.',
      uploadGenericError: 'Failed to upload payment proof. Please try again.',
      actions: {
        uploadProofMonth1: 'Upload Proof (Month 1)',
        manageMonthlyPayments: 'Manage Monthly Payments',
        cancelEnrollment: 'Cancel Enrollment'
      },
      emptyAll: {
        noActiveTitle: 'No Active Enrollments',
        noActiveBody: "You don't have any active or pending enrollments at the moment.",
        browseCourses: 'Browse Available Courses'
      },
      confirmCancel: 'Are you sure you want to cancel this enrollment? This action cannot be undone.'
    },
    monthlyPayments: {
      title: 'Manage Monthly Payments',
      activeSince: 'Active since:',
      monthN: 'Month {{n}}',
      payNow: 'Pay Now',
      empty: 'You have no active enrollments with recurring payments.',
      status: { paid: 'Paid', pending: 'Pending', due: 'Due', locked: 'Locked' },
      submittedTitle: 'Payment Proof Submitted',
      submittedMsg: 'Proof "{{file}}" for month {{month}} submitted successfully! Your payment is now pending confirmation.',
      failedTitle: 'Payment Submission Failed',
      failedMsg: 'Error submitting payment proof. Please try again.'
    },
    profile: {
      loading: 'Loading profile...',
      welcomeBack: 'Welcome back, {{name}}!',
      subtitle: "Here's your personal dashboard.",
      personalInfo: 'Personal Info',
      edit: 'Edit',
      save: 'Save',
      saving: 'Saving...',
      updateSuccess: 'Profile updated successfully!',
      changeEmail: 'Change Email Address',
      changePassword: 'Change Password',
      summary: {
        title: 'Enrollment Summary',
        total: 'Total',
        active: 'Active',
        pending: 'Pending',
        viewAll: 'View All Enrollments'
      },
      payments: {
        title: 'Payment History',
        paidOn: 'Paid on:',
        none: 'No completed payments found.',
        paymentNumber: 'Payment #{{n}}',
        course: 'Course',
        revision: 'Revision',
        enrollment: 'Enrollment',
        group: 'Group'
      }
    },
    confirmation: {
      title: 'Confirm Your Enrollment',
      details: 'Details',
      enrollingIn: 'You are enrolling in:',
      firstMonthPayment: "First Month's Payment",
      registrationFee: 'Registration Fee (one-time)',
      regAlreadyPaidTitle: 'Registration fee already paid',
      regAlreadyPaidBody: "You've already paid the one-time registration fee with your first enrollment.",
      totalDue: 'Total Due',
      paymentInfo: 'Payment Information',
      paymentInfoBody: "To complete your enrollment, please make the payment using one of the methods below. Your spot will be reserved upon confirmation of payment.",
      bankTransfer: 'Bank Transfer',
      bankTransferNote: 'Please use your full name and item title as the payment reference.',
      bank: 'Bank',
      rib: 'RIB',
      iban: 'IBAN',
      beneficiary: 'Beneficiary',
      reference: 'Reference',
      inPersonPayment: 'In-Person Payment',
      inPersonPaymentBody: "You can also pay directly at our center's reception desk.",
      processing: 'Processing...',
      confirmRequest: 'Confirm Enrollment Request',
      loadingConfirm: 'Loading confirmation...',
      errorNoGroup: 'Error: No group ID found. Please try selecting your option again.',
      errorGeneric: 'An error occurred while processing your enrollment. Please try again.'
    },
    nav: {
      courses: 'Courses',
      revisions: 'Revisions',
      examensTestDaF: 'TestDaF Exams',
      finalExamLink: 'Final Exam',
      installApp: 'Install App',
      dashboard: 'Dashboard',
      schedule: 'Schedule',
      profile: 'Profile',
      myEnrollments: 'My Enrollments',
      monthlyPayments: 'Monthly Payments',
      login: 'Log In',
      signup: 'Sign Up',
      logout: 'Log Out',
      loggingOut: 'Logging out...'
    },
    schedule: {
      titleCompany: 'Full Company Schedule',
      titleTeaching: 'My Teaching Schedule',
      titleStudent: 'My Class Schedule',
      loadingData: 'Loading schedule data...',
      noEventsForDay: 'No events scheduled for {{day}}.',
      cancelled: 'CANCELLED',
      sessionCancelled: 'THIS SESSION IS CANCELLED',
      reinstateSession: 'Reinstate Session',
      cancelSession: 'Cancel Session',
      instructorShort: 'Instr:',
      refreshing: 'Refreshing...',
      refreshDisplay: 'Refresh display',
      filters: {
        studentName: 'Student Name',
        studentPlaceholder: 'e.g., John Doe',
        instructor: 'Instructor',
        allInstructors: 'All Instructors',
        sessionType: 'Session Type',
        allTypes: 'All Types',
        nSelected: '{{n}} selected',
        types: {
          online: 'Online',
          inPerson: 'In-Person',
          both: 'Both (Written & Oral)'
        },
        showCurrentOnly: 'Show current events only',
        desktopDayView: 'Day view (Desktop)',
        reset: 'Reset Filters',
        group: { course: 'Course', revision: 'Revision' }
      },
      days: {
        Mondays: 'Monday',
        Tuesdays: 'Tuesday',
        Wednesdays: 'Wednesday',
        Thursdays: 'Thursday',
        Fridays: 'Friday',
        Saturdays: 'Saturday',
        Sundays: 'Sunday'
      },
      modal: {
        date: 'Date',
        time: 'Time',
        instructor: 'Instructor',
        joinSession: 'Join Session',
        addEditLink: 'Add/Edit Session Link',
        enrolledStudents: 'Enrolled Students ({{count}})',
        noStudents: 'No students are enrolled in this session.',
        close: 'Close',
        sessionLink: 'Session Link',
        forOn: 'For {{title}} on {{date}}',
        meetingUrl: 'Meeting URL',
        meetingUrlPlaceholder: 'https://meet.google.com/...',
        removeOverrideHint: 'Leave blank to remove the daily override.',
        cancel: 'Cancel',
        saveLink: 'Save Link'
      },
      confirm: {
        reactivateTitle: 'Reinstate session',
        cancelTitle: 'Cancel session',
        reactivateMessage: 'Reinstate this session?\n\n{{title}}\n{{date}} - {{time}}',
        cancelMessage: 'Cancel this session?\n\n{{title}}\n{{date}} - {{time}}',
        reactivateButton: 'Reinstate',
        confirmButton: 'Confirm',
        processing: 'Processing...',
        error: 'Error:',
        pleaseWait: 'Please wait'
      }
    }
    ,
    dashboard: {
      student: {
        loading: 'Loading dashboard...',
        loadingData: 'Loading your dashboard data...',
        welcomeBackShort: 'Welcome, {{name}}!',
        subtitle: "Here's a summary of your activities.",
        cancelledTitle: 'Cancelled Sessions',
        cancelledCount: '{{count}} cancelled',
        pendingPaymentRequired: 'Pending Payment Required',
        enrollmentCount: '{{count}} enrollments',
        inProgress: 'In Progress:',
        upNext: 'Up Next:',
        sessionCancelled: 'Session Cancelled',
        noUpcomingTitle: 'No upcoming sessions',
        noUpcomingBody: 'Check back later or view your full schedule.',
        todaySchedule: "Today's Schedule",
        noSessionsToday: 'No sessions scheduled for today.',
        stats: {
          activeEnrollments: 'Active Enrollments',
          pendingEnrollments: 'Pending Enrollments',
          pendingPayments: 'Pending Payments'
        },
        activeEnrollmentsTitle: 'Active Enrollments',
        viewAll: 'View All →',
        noActiveEnrollments: 'You have no active enrollments.',
        manageAllPayments: 'Manage All Payments',
        status: { inProgress: 'In Progress' }
      }
    }
  },
  fr: {
    app: { name: 'Alingua Academy' },
    loading: { loading: 'Chargement...' },
    common: {
      back: 'Retour',
      backToHome: "Retour à l'accueil",
      error: 'Erreur',
      notFound: 'Introuvable',
      instructor: 'Formateur',
      unavailable: 'Indisponible',
      full: 'Complet',
      inactive: 'Inactif',
      enroll: "S'inscrire",
      close: 'Fermer',
      ok: 'OK',
      status: { pending: 'En attente', active: 'Actif', cancelled: 'Annulé' },
      pricePerMonth: '{{price}} MAD / mois',
      monthsDuration: 'Mois de durée',
      sessionsPerMonth: 'Sessions par mois',
      search: 'Rechercher {{title}}...',
      loadingList: 'Chargement {{title}}...'
    },
    courses: {
      inPerson: 'Cours en présentiel',
      online: 'Cours en ligne',
      noneForQuery: 'Aucun cours trouvé pour "{{q}}".',
      noneInCategory: "Aucun cours disponible dans cette catégorie pour le moment.",
      backToCourses: 'Retour aux cours',
      backToAll: 'Retour à tous les cours',
      notFoundTitle: 'Cours introuvable',
      notFoundBody: "Désolé, nous n'avons pas trouvé le cours recherché.",
      scheduleGroups: 'Planning et groupes'
    },
    revisionsPg: {
      title: 'Séances de révision',
      searchPlaceholder: 'Rechercher des séances de révision...',
      loading: 'Chargement des séances de révision...',
      noneForQuery: 'Aucune séance de révision trouvée pour "{{q}}".',
      noneAvailable: 'Aucune séance de révision disponible pour le moment.',
      backToRevisions: 'Retour aux révisions',
      backToAll: 'Retour à toutes les révisions',
      loadingOne: 'Chargement de la révision...',
      notFoundTitle: 'Révision introuvable',
      notFoundBody: "Désolé, nous n'avons pas trouvé la séance de révision recherchée.",
      scheduleEnrollment: 'Planning et inscription',
      yourPaymentStatus: 'Votre statut de paiement'
    },
    install: {
      iosTitle: 'Installer {{app}} sur iPhone',
      iosIntro: "Suivez ces étapes pour ajouter l'application à votre écran d'accueil :",
      iosSteps: [
        'Ouvrez cette page dans Safari (pas dans un navigateur tiers).',
        "Touchez le bouton Partager (le carré avec une flèche vers le haut).",
        "Faites défiler la feuille de partage et choisissez \"Ajouter à l’écran d’accueil\".",
        'Touchez "Ajouter" en haut à droite pour confirmer.'
      ],
      androidTitle: 'Installer {{app}} sur Android',
      androidIntro: "Si votre navigateur n'a pas affiché de demande d'installation, suivez ces étapes manuelles :",
      androidSteps: [
        'Ouvrez cette page dans Google Chrome pour de meilleurs résultats.',
        'Touchez le menu du navigateur (trois points ⋮) en haut à droite.',
        'Choisissez « Ajouter à l’écran d’accueil » ou « Installer l’application » dans le menu.',
        'Touchez « Ajouter » pour confirmer ; l’application apparaîtra sur votre écran d’accueil.'
      ],
      androidXiaomiNote: "Remarque : le navigateur intégré de Xiaomi et certains navigateurs OEM peuvent ne pas prendre en charge l'installation automatique des PWA. Si vous ne voyez pas \"Ajouter à l'écran d'accueil\", essayez d'ouvrir cette page dans Google Chrome.",
      close: 'Fermer',
      notAvailable: "Installation indisponible sur ce navigateur/profil. Vérifiez les paramètres du navigateur ou essayez avec un navigateur compatible (Chrome).",
      promptFailed: "Échec de la demande d'installation : {{error}}"
    },
    landing: {
      title: 'Développez vos compétences',
      subtitle: 'Choisissez votre méthode d’apprentissage et commencez dès aujourd’hui.',
      installButton: "Installer l'application",
      cards: {
        inPerson: {
          title: 'Cours en présentiel',
          desc: 'Participez à des cours interactifs dans nos locaux modernes avec des formateurs experts.'
        },
        online: {
          title: 'Cours en ligne',
          desc: 'Apprenez à votre rythme, où que vous soyez, avec un accès 24/7 à nos ressources.'
        },
        revisions: {
          title: 'Séances de révision',
          desc: 'Préparez vos examens avec des séances ciblées animées par des experts.'
        }
      }
    },
    testFinal: {
      hero: {
        titleMain: 'Examens Test ',
        titleHighlight: 'DAF',
        subtitle: "Ne ratez pas les prochaines sessions d'examen !",
        ctaContact: 'Contact',
        ctaRegister: "S'inscrire"
      },
      stats: {
        qualifiedTeachers: 'Professeurs qualifiés',
        highQualityCourses: 'Cours de langue de haute qualité',
        interactiveMethods: "Méthodes d'enseignement interactives",
        trainedStudents: 'Étudiants formés',
        variedCourses: 'Cours variés',
        scheduleFlexibility: 'Flexibilité des horaires'
      },
      exams: {
        title: 'Inscrivez-vous aux examens prochains !',
        loading: 'Chargement...',
        invalidData: "Des examens existent mais les champs 'final_exam_label' ou 'final_exam_link' sont vides ou manquants.",
        none: 'Aucun examen disponible',
        loadError: 'Erreur lors du chargement des examens'
      },
      cards: {
        testdaf: {
          title: 'Passeport pour les études en Allemagne',
          subtitle: 'Certification reconnue :',
          bullet1: 'Niveau B2 – C1 CECRL.',
          bullet2: 'Reconnu par toutes les universités en Allemagne.'
        },
        onset: {
          title: 'Évaluation flexible des compétences',
          subtitle: 'Test en ligne adaptatif :',
          bullet1: 'Évalue compréhension écrite et orale.',
          bullet2: 'Niveaux A2 à B2 CECRL.'
        },
        dmat: {
          title: 'Évaluez votre potentiel pour les études de master',
          bullet1: 'Évaluation ciblée selon les disciplines.',
          bullet2: 'Aide à identifier les candidats les plus aptes.'
        },
        testas: {
          title: 'Clé pour un parcours universitaire adapté',
          bullet1: 'Facilite l’accès aux universités allemandes',
          bullet2: 'Optimise vos chances d’admission'
        }
      },
      ctaSection: {
        title: 'Rejoignez nos candidats dès maintenant !',
        preparationCardTitle: 'Commencez votre préparation dès aujourd’hui !',
        examCardTitle: 'Inscrivez-vous aux examens !',
        prepareButton: 'Préparer',
        registerButton: "S'inscrire"
      },
      footer: {
        description: 'Alingua Academy est dédiée à vous offrir des cours de langue de haute qualité. Nos programmes sont conçus pour être accessibles et engageants, guidés par des professeurs expérimentés.',
        quickLinksTitle: 'Liens rapides',
        contactTitle: 'Nos coordonnées',
        addressLine1: 'Route des Abattoirs Résidence El Jawhara Tower 2ème Étage N°19',
        addressLine2: "Av. Mohamed 5, Center d'Affaires Talha, Diour Marrakech",
        phone: '07 20 97 55 25',
        email: 'info@alingua.ma',
        bottomNote: 'Alingua Academy © Site développé par Go Brand, Agence de marketing digital'
      }
    },
    components: {
      card: {
        learnMore: 'En savoir plus'
      }
    },
    auth: {
      loginTitle: 'Se connecter',
      email: 'Email',
      password: 'Mot de passe',
      submitLogin: 'Se connecter',
      submittingLogin: 'Connexion...',
      waitLogin: 'Veuillez patienter pendant la vérification de vos identifiants...',
      preloading: 'Chargement des données en cours...',
      noAccount: "Vous n'avez pas de compte ?",
      signUp: "S'inscrire",
      resetTitle: 'Réinitialiser le mot de passe',
      resetIntro: "Entrez votre email et nous vous enverrons des instructions pour réinitialiser votre mot de passe.",
      emailPlaceholder: 'vous@exemple.com',
      cancel: 'Annuler',
      sendInstructions: 'Envoyer les instructions',
      signupBannerTitle: 'Complétez votre profil pour vous inscrire',
      signupBannerAlt: 'Vous avez déjà un compte ?',
      loginLink: 'Se connecter',
      signupTitle: 'Créer votre compte',
      uploading: 'Téléversement...',
      changePhoto: 'Changer la photo',
      uploadPhoto: 'Téléverser une photo',
      removePhoto: 'Supprimer la photo',
      firstName: 'Prénom',
      lastName: 'Nom',
      dob: 'Date de naissance',
      nationalId: "Numéro d'identité nationale",
      city: 'Ville',
      phone: 'Numéro de téléphone',
      emailAddress: 'Adresse email',
      submitSignup: 'Créer le compte',
      creatingAccount: 'Création du compte...',
      uploadingPhoto: 'Téléversement de la photo...'
    },
    myEnrollments: {
      title: 'Mes inscriptions',
      loading: 'Chargement des inscriptions...',
      tabs: {
        inPerson: 'Cours en présentiel',
        online: 'Cours en ligne',
        revisions: 'Séances de révision'
      },
      emptyCategory: "Vous n’avez aucune inscription dans cette catégorie.",
      enrolledOn: 'Inscrit le :',
      progress: 'Progression',
      paidCount: '{{paid}}/{{total}} payés',
      pendingConfirmation: 'Inscription en attente de confirmation de paiement.',
      pendingFirstMonth: 'Inscription en attente du paiement du premier mois.',
      includesRegFee: '(Inclut des frais d’inscription de {{fee}} MAD)',
      uploadFailedTitle: 'Échec du téléversement',
      uploadSuccessTitle: 'Téléversement réussi',
      uploadNoPending: "Aucun paiement en attente trouvé pour cette inscription.",
      uploadSuccessMessage: 'Justificatif "{{file}}" téléversé avec succès ! Votre paiement est désormais en attente de confirmation.',
      uploadGenericError: 'Échec du téléversement du justificatif. Veuillez réessayer.',
      actions: {
        uploadProofMonth1: 'Téléverser le justificatif (Mois 1)',
        manageMonthlyPayments: 'Gérer les paiements mensuels',
        cancelEnrollment: 'Annuler l’inscription'
      },
      emptyAll: {
        noActiveTitle: 'Aucune inscription active',
        noActiveBody: "Vous n’avez aucune inscription active ou en attente pour le moment.",
        browseCourses: 'Parcourir les cours disponibles'
      },
      confirmCancel: 'Êtes-vous sûr de vouloir annuler cette inscription ? Cette action est irréversible.'
    },
    monthlyPayments: {
      title: 'Gérer les paiements mensuels',
      activeSince: 'Actif depuis :',
      monthN: 'Mois {{n}}',
      payNow: 'Payer maintenant',
      empty: 'Vous n’avez aucune inscription active avec paiements récurrents.',
      status: { paid: 'Payé', pending: 'En attente', due: 'À payer', locked: 'Verrouillé' },
      submittedTitle: 'Justificatif de paiement envoyé',
      submittedMsg: 'Justificatif "{{file}}" pour le mois {{month}} envoyé avec succès ! Votre paiement est maintenant en attente de confirmation.',
      failedTitle: 'Échec de l’envoi du paiement',
      failedMsg: 'Erreur lors de l’envoi du justificatif. Veuillez réessayer.'
    },
    profile: {
      loading: 'Chargement du profil...',
      welcomeBack: 'Bienvenue, {{name}} !',
      subtitle: 'Voici votre tableau de bord personnel.',
      personalInfo: 'Informations personnelles',
      edit: 'Modifier',
      save: 'Enregistrer',
      saving: 'Enregistrement...',
      updateSuccess: 'Profil mis à jour avec succès !',
      changeEmail: "Changer l'adresse e-mail",
      changePassword: 'Changer le mot de passe',
      summary: {
        title: "Récapitulatif des inscriptions",
        total: 'Total',
        active: 'Actif',
        pending: 'En attente',
        viewAll: 'Voir toutes les inscriptions'
      },
      payments: {
        title: 'Historique des paiements',
        paidOn: 'Payé le :',
        none: 'Aucun paiement complété trouvé.',
        paymentNumber: 'Paiement n°{{n}}',
        course: 'Cours',
        revision: 'Révision',
        enrollment: 'Inscription',
        group: 'Groupe'
      }
    },
    confirmation: {
      title: "Confirmer votre inscription",
      details: 'Détails',
      enrollingIn: "Vous vous inscrivez à :",
      firstMonthPayment: 'Paiement du premier mois',
      registrationFee: "Frais d'inscription (unique)",
      regAlreadyPaidTitle: "Frais d'inscription déjà payés",
      regAlreadyPaidBody: "Vous avez déjà payé les frais d'inscription lors de votre première inscription.",
      totalDue: 'Total à payer',
      paymentInfo: 'Informations de paiement',
      paymentInfoBody: "Pour finaliser votre inscription, veuillez effectuer le paiement en utilisant l'une des méthodes ci-dessous. Votre place sera réservée après la confirmation du paiement.",
      bankTransfer: 'Virement bancaire',
      bankTransferNote: 'Veuillez utiliser votre nom complet et le titre de l’élément comme référence de paiement.',
      bank: 'Banque',
      rib: 'RIB',
      iban: 'IBAN',
      beneficiary: 'Bénéficiaire',
      reference: 'Référence',
      inPersonPayment: 'Paiement sur place',
      inPersonPaymentBody: 'Vous pouvez également payer directement à la réception de notre centre.',
      processing: 'Traitement...',
      confirmRequest: "Confirmer la demande d'inscription",
      loadingConfirm: "Chargement de la confirmation...",
      errorNoGroup: "Erreur : aucun identifiant de groupe trouvé. Veuillez sélectionner à nouveau votre option.",
      errorGeneric: "Une erreur s'est produite lors du traitement de votre inscription. Veuillez réessayer."
    },
    nav: {
      courses: 'Cours',
      revisions: 'Révisions',
      examensTestDaF: 'Examens TestDaF',
      finalExamLink: 'Examen final',
      installApp: "Installer l'application",
      dashboard: 'Tableau de bord',
      schedule: 'Emploi du temps',
      profile: 'Profil',
      myEnrollments: 'Mes inscriptions',
      monthlyPayments: 'Paiements mensuels',
      login: 'Se connecter',
      signup: "S'inscrire",
      logout: 'Se déconnecter',
      loggingOut: 'Déconnexion...'
    },
    schedule: {
      titleCompany: "Emploi du temps de l'entreprise",
      titleTeaching: 'Mon emploi du temps (enseignement)',
      titleStudent: 'Mon emploi du temps',
      loadingData: "Chargement des données d'emploi du temps...",
      noEventsForDay: 'Aucun événement prévu pour {{day}}.',
      cancelled: 'ANNULÉ',
      sessionCancelled: 'Cette session est annulée',
      reinstateSession: 'Réactiver la session',
      cancelSession: 'Annuler la session',
      instructorShort: 'Form. :',
      refreshing: 'Actualisation...',
      refreshDisplay: "Actualiser l'affichage",
      filters: {
        studentName: 'Nom de l’élève',
        studentPlaceholder: 'ex. Jean Dupont',
        instructor: 'Formateur',
        allInstructors: 'Tous les formateurs',
        sessionType: 'Type de séance',
        allTypes: 'Tous les types',
        nSelected: '{{n}} sélectionné(s)',
        types: {
          online: 'En ligne',
          inPerson: 'En présentiel',
          both: 'Les deux (Écrit & Oral)'
        },
        showCurrentOnly: 'Afficher uniquement les séances en cours',
        desktopDayView: 'Vue par jour (PC)',
        reset: 'Réinitialiser les filtres',
        group: { course: 'Cours', revision: 'Révision' }
      },
      days: {
        Mondays: 'Lundi',
        Tuesdays: 'Mardi',
        Wednesdays: 'Mercredi',
        Thursdays: 'Jeudi',
        Fridays: 'Vendredi',
        Saturdays: 'Samedi',
        Sundays: 'Dimanche'
      },
      modal: {
        date: 'Date',
        time: 'Heure',
        instructor: 'Formateur',
        joinSession: 'Rejoindre la séance',
        addEditLink: 'Ajouter/Modifier le lien',
        enrolledStudents: 'Élèves inscrits ({{count}})',
        noStudents: "Aucun élève n'est inscrit à cette séance.",
        close: 'Fermer',
        sessionLink: 'Lien de la séance',
        forOn: 'Pour {{title}} le {{date}}',
        meetingUrl: 'URL de réunion',
        meetingUrlPlaceholder: 'https://meet.google.com/...',
        removeOverrideHint: "Laisser vide pour supprimer le lien du jour.",
        cancel: 'Annuler',
        saveLink: 'Enregistrer le lien'
      },
      confirm: {
        reactivateTitle: 'Réactiver la séance',
        cancelTitle: 'Annuler la séance',
        reactivateMessage: 'Réactiver cette séance ?\n\n{{title}}\n{{date}} - {{time}}',
        cancelMessage: 'Annuler cette séance ?\n\n{{title}}\n{{date}} - {{time}}',
        reactivateButton: 'Réactiver',
        confirmButton: 'Confirmer',
        processing: 'Traitement en cours...',
        error: 'Erreur :',
        pleaseWait: 'Veuillez patienter'
      }
    }
    ,
    dashboard: {
      student: {
        loading: 'Chargement du tableau de bord...',
        loadingData: 'Chargement des données de votre tableau de bord...',
        welcomeBackShort: 'Bienvenue, {{name}} !',
        subtitle: 'Voici un récapitulatif de vos activités.',
        cancelledTitle: 'Séances annulées',
        cancelledCount: '{{count}} annulée(s)',
        pendingPaymentRequired: 'Paiement en attente requis',
        enrollmentCount: '{{count}} inscription(s)',
        inProgress: 'En cours :',
        upNext: 'À venir :',
        sessionCancelled: 'Séance annulée',
        noUpcomingTitle: 'Aucune séance à venir',
        noUpcomingBody: "Revenez plus tard ou consultez votre emploi du temps complet.",
        todaySchedule: "Planning d'aujourd'hui",
        noSessionsToday: "Aucune séance prévue aujourd'hui.",
        stats: {
          activeEnrollments: 'Inscriptions actives',
          pendingEnrollments: 'Inscriptions en attente',
          pendingPayments: 'Paiements en attente'
        },
        activeEnrollmentsTitle: 'Inscriptions actives',
        viewAll: 'Voir tout →',
        noActiveEnrollments: "Vous n'avez aucune inscription active.",
        manageAllPayments: 'Gérer tous les paiements',
        status: { inProgress: 'En cours' }
      }
    }
  },
  ar: {
    app: { name: 'ألينغوا أكاديمي' },
    loading: { loading: 'جارٍ التحميل...' },
    common: {
      back: 'رجوع',
      backToHome: 'العودة إلى الصفحة الرئيسية',
      error: 'خطأ',
      notFound: 'غير موجود',
      instructor: 'المدرس',
      unavailable: 'غير متاح',
      full: 'ممتلئ',
      inactive: 'غير نشط',
      enroll: 'التسجيل',
      close: 'إغلاق',
      ok: 'حسناً',
      status: { pending: 'قيد الانتظار', active: 'نشط', cancelled: 'ملغى' },
      pricePerMonth: '{{price}} درهم / الشهر',
      monthsDuration: 'مدة بالأشهر',
      sessionsPerMonth: 'حصص في الشهر',
      search: 'ابحث في {{title}}...',
      loadingList: 'جارٍ تحميل {{title}}...'
    },
    courses: {
      inPerson: 'دورات بالحضور الشخصي',
      online: 'دورات عبر الإنترنت',
      noneForQuery: 'لا توجد دورات لـ "{{q}}".',
      noneInCategory: 'لا توجد دورات في هذه الفئة حالياً.',
      backToCourses: 'العودة إلى الدورات',
      backToAll: 'العودة إلى كل الدورات',
      notFoundTitle: 'الدورة غير موجودة',
      notFoundBody: 'عذراً، لم نجد الدورة المطلوبة.',
      scheduleGroups: 'الجدول والمجموعات'
    },
    revisionsPg: {
      title: 'حصص المراجعة',
      searchPlaceholder: 'ابحث عن حصص المراجعة...',
      loading: 'جارٍ تحميل حصص المراجعة...',
      noneForQuery: 'لا توجد حصص مراجعة لـ "{{q}}".',
      noneAvailable: 'لا توجد حصص مراجعة حالياً.',
      backToRevisions: 'العودة إلى المراجعات',
      backToAll: 'العودة إلى كل المراجعات',
      loadingOne: 'جارٍ تحميل المراجعة...',
      notFoundTitle: 'المراجعة غير موجودة',
      notFoundBody: 'عذراً، لم نجد حصة المراجعة المطلوبة.',
      scheduleEnrollment: 'الجدول والتسجيل',
      yourPaymentStatus: 'حالة الدفع الخاصة بك'
    },
    install: {
      iosTitle: 'تثبيت {{app}} على iPhone',
      iosIntro: 'اتبع هذه الخطوات لإضافة التطبيق إلى الشاشة الرئيسية:',
      iosSteps: [
        'افتح هذه الصفحة في Safari (وليس في متصفح طرف ثالث).',
        'اضغط على زر المشاركة (مربع مع سهم لأعلى).',
        'مرر في قائمة المشاركة واختر "إضافة إلى الشاشة الرئيسية".',
        'اضغط "إضافة" في أعلى اليمين للتأكيد.'
      ],
      androidTitle: 'تثبيت {{app}} على Android',
      androidIntro: 'إذا لم يظهر متصفحك مطالبة بالتثبيت، اتبع هذه الخطوات اليدوية:',
      androidSteps: [
        'افتح هذه الصفحة في Google Chrome للحصول على أفضل النتائج.',
        'اضغط على قائمة المتصفح (ثلاث نقاط ⋮) في أعلى اليمين.',
        'اختر "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق" من القائمة.',
        'اضغط "إضافة" للتأكيد؛ سيظهر التطبيق على شاشتك الرئيسية.'
      ],
      androidXiaomiNote: 'ملاحظة: قد لا يدعم متصفح شاومي وبعض متصفحات الشركات المصنعة تثبيت PWA تلقائياً. إذا لم ترَ "إضافة إلى الشاشة الرئيسية"، جرّب فتح الصفحة في Google Chrome.',
      close: 'إغلاق',
      notAvailable: 'التثبيت غير متاح على هذا المتصفح/الملف الشخصي. تحقق من إعدادات المتصفح أو جرّب متصفحاً مدعوماً (Chrome).',
      promptFailed: 'فشل طلب التثبيت: {{error}}'
    },
    landing: {
      title: 'طوّر مهاراتك',
      subtitle: 'اختر طريقة التعلم وابدأ رحلتك اليوم.',
      installButton: 'تثبيت التطبيق',
      cards: {
        inPerson: {
          title: 'دورات بالحضور الشخصي',
          desc: 'شارك في حصص تفاعلية في مرافقنا الحديثة مع مدرّسين خبراء.'
        },
        online: {
          title: 'دورات عبر الإنترنت',
          desc: 'تعلّم وفق وتيرتك من أي مكان، مع وصول 24/7 إلى مواردنا.'
        },
        revisions: {
          title: 'حصص المراجعة',
          desc: 'استعد لامتحاناتك بحصص مراجعة مركّزة مع خبراء المادة.'
        }
      }
    },
    testFinal: {
      hero: {
        titleMain: 'امتحانات ',
        titleHighlight: 'TestDaF',
        subtitle: 'لا تفوّت الجلسات القادمة للامتحان!',
        ctaContact: 'تواصل معنا',
        ctaRegister: 'سجّل الآن'
      },
      stats: {
        qualifiedTeachers: 'مدرّسون مؤهلون',
        highQualityCourses: 'دورات لغة عالية الجودة',
        interactiveMethods: 'أساليب تدريس تفاعلية',
        trainedStudents: 'طلاب تم تدريبهم',
        variedCourses: 'دورات متنوعة',
        scheduleFlexibility: 'مرونة في الجداول'
      },
      exams: {
        title: 'سجّل في الامتحانات القادمة!',
        loading: 'جارٍ التحميل...',
        invalidData: "توجد امتحانات لكن حقلي 'final_exam_label' أو 'final_exam_link' مفقودان.",
        none: 'لا توجد امتحانات متاحة',
        loadError: 'فشل تحميل الامتحانات'
      },
      cards: {
        testdaf: {
          title: 'جواز للدراسة في ألمانيا',
          subtitle: 'شهادة معترف بها:',
          bullet1: 'المستوى B2 – C1 وفق الإطار الأوروبي.',
          bullet2: 'معترف بها في جميع الجامعات الألمانية.'
        },
        onset: {
          title: 'تقييم مرن للمهارات',
          subtitle: 'اختبار تكيفي عبر الإنترنت:',
          bullet1: 'يقيم الفهم الكتابي والسمعي.',
          bullet2: 'المستويات A2 إلى B2 وفق الإطار الأوروبي.'
        },
        dmat: {
          title: 'قيّم قدراتك لدراسات الماستر',
          bullet1: 'تقييم موجّه بحسب التخصصات.',
          bullet2: 'يساعد على تحديد المرشحين الأنسب.'
        },
        testas: {
          title: 'مفتاح لمسار جامعي مناسب',
          bullet1: 'يسهل الالتحاق بالجامعات الألمانية',
          bullet2: 'يعزز فرص قبولك'
        }
      },
      ctaSection: {
        title: 'انضم إلى مرشحينا الآن!',
        preparationCardTitle: 'ابدأ تحضيرك اليوم!',
        examCardTitle: 'سجّل للامتحانات!',
        prepareButton: 'التحضير',
        registerButton: 'التسجيل'
      },
      footer: {
        description: 'أكاديمية ألينغوا مكرسة لتقديم دورات لغة عالية الجودة. برامجنا مصممة لتكون في متناول الجميع وجذابة ويقدّمها مدرسون ذوو خبرة.',
        quickLinksTitle: 'روابط سريعة',
        contactTitle: 'بيانات التواصل لدينا',
        addressLine1: 'طريق المسالخ، إقامة الجوهرة، الطابق الثاني رقم 19',
        addressLine2: 'شارع محمد الخامس، مركز الأعمال طلحة، حي ديور مراكش',
        phone: '07 20 97 55 25',
        email: 'info@alingua.ma',
        bottomNote: 'ألينغوا أكاديمي © الموقع مطوّر من Go Brand، وكالة تسويق رقمي'
      }
    },
    components: {
      card: {
        learnMore: 'اكتشف المزيد'
      }
    },
    auth: {
      loginTitle: 'تسجيل الدخول',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      submitLogin: 'تسجيل الدخول',
      submittingLogin: 'جارٍ تسجيل الدخول...',
      waitLogin: 'يرجى الانتظار ريثما نتحقق من بيانات اعتمادك...',
      preloading: 'جارٍ تحميل البيانات...',
      noAccount: 'لا تملك حساباً؟',
      signUp: 'إنشاء حساب',
      resetTitle: 'إعادة تعيين كلمة المرور',
      resetIntro: 'أدخل بريدك الإلكتروني وسنرسل لك تعليمات لإعادة تعيين كلمة المرور.',
      emailPlaceholder: 'you@example.com',
      cancel: 'إلغاء',
      sendInstructions: 'إرسال التعليمات',
      signupBannerTitle: 'أكمل ملفك الشخصي للتسجيل',
      signupBannerAlt: 'لديك حساب بالفعل؟',
      loginLink: 'تسجيل الدخول',
      signupTitle: 'إنشاء حسابك',
      uploading: 'جارٍ الرفع...',
      changePhoto: 'تغيير الصورة',
      uploadPhoto: 'رفع صورة',
      removePhoto: 'حذف الصورة',
      firstName: 'الاسم',
      lastName: 'اللقب',
      dob: 'تاريخ الميلاد',
      nationalId: 'رقم الهوية الوطنية',
      city: 'المدينة',
      phone: 'رقم الهاتف',
      emailAddress: 'البريد الإلكتروني',
      submitSignup: 'إنشاء الحساب',
      creatingAccount: 'جارٍ إنشاء الحساب...',
      uploadingPhoto: 'جارٍ رفع الصورة...'
    },
    myEnrollments: {
      title: 'تسجيلاتي',
      loading: 'جارٍ تحميل بيانات التسجيل...',
      tabs: {
        inPerson: 'دورات حضورية',
        online: 'دورات عبر الإنترنت',
        revisions: 'حصص المراجعة'
      },
      emptyCategory: 'لا توجد تسجيلات في هذه الفئة.',
      enrolledOn: 'تاريخ التسجيل:',
      progress: 'التقدم',
      paidCount: '{{paid}}/{{total}} مدفوعة',
      pendingConfirmation: 'التسجيل قيد انتظار تأكيد الدفع.',
      pendingFirstMonth: 'التسجيل قيد انتظار دفع الشهر الأول.',
      includesRegFee: '(يشمل رسوم التسجيل {{fee}} درهم)',
      uploadFailedTitle: 'فشل الرفع',
      uploadSuccessTitle: 'تم الرفع بنجاح',
      uploadNoPending: 'لا يوجد دفع قيد الانتظار لهذه التسجيل.',
      uploadSuccessMessage: 'تم رفع إثبات الدفع "{{file}}" بنجاح! دفعتك الآن قيد التأكيد.',
      uploadGenericError: 'فشل رفع إثبات الدفع. يرجى المحاولة مرة أخرى.',
      actions: {
        uploadProofMonth1: 'رفع الإثبات (الشهر 1)',
        manageMonthlyPayments: 'إدارة الدفعات الشهرية',
        cancelEnrollment: 'إلغاء التسجيل'
      },
      emptyAll: {
        noActiveTitle: 'لا توجد تسجيلات نشطة',
        noActiveBody: 'ليس لديك أي تسجيلات نشطة أو قيد الانتظار حالياً.',
        browseCourses: 'تصفح الدورات المتاحة'
      },
      confirmCancel: 'هل أنت متأكد أنك تريد إلغاء هذا التسجيل؟ هذا الإجراء لا يمكن التراجع عنه.'
    },
    monthlyPayments: {
      title: 'إدارة الدفعات الشهرية',
      activeSince: 'نشطة منذ:',
      monthN: 'الشهر {{n}}',
      payNow: 'ادفع الآن',
      empty: 'لا توجد لديك تسجيلات نشطة بدفعات شهرية.',
      status: { paid: 'مدفوعة', pending: 'قيد الانتظار', due: 'مستحق', locked: 'مقفل' },
      submittedTitle: 'تم إرسال إثبات الدفع',
      submittedMsg: 'تم إرسال الإثبات "{{file}}" للشهر {{month}} بنجاح! دفعتك الآن قيد التأكيد.',
      failedTitle: 'فشل إرسال الدفع',
      failedMsg: 'حدث خطأ عند إرسال إثبات الدفع. يرجى المحاولة مرة أخرى.'
    },
    profile: {
      loading: 'جارٍ تحميل الملف الشخصي...',
      welcomeBack: 'مرحباً بعودتك، {{name}}!',
      subtitle: 'إليك لوحة التحكم الخاصة بك.',
      personalInfo: 'المعلومات الشخصية',
      edit: 'تعديل',
      save: 'حفظ',
      saving: 'جارٍ الحفظ...',
      updateSuccess: 'تم تحديث الملف الشخصي بنجاح!',
      changeEmail: 'تغيير البريد الإلكتروني',
      changePassword: 'تغيير كلمة المرور',
      summary: {
        title: 'ملخص التسجيلات',
        total: 'الإجمالي',
        active: 'نشط',
        pending: 'قيد الانتظار',
        viewAll: 'عرض جميع التسجيلات'
      },
      payments: {
        title: 'سجلّ المدفوعات',
        paidOn: 'تم الدفع في:',
        none: 'لا توجد مدفوعات مكتملة.',
        paymentNumber: 'الدفع رقم {{n}}',
        course: 'دورة',
        revision: 'مراجعة',
        enrollment: 'تسجيل',
        group: 'مجموعة'
      }
    },
    confirmation: {
      title: 'تأكيد التسجيل',
      details: 'التفاصيل',
      enrollingIn: 'أنت تسجل في:',
      firstMonthPayment: 'دفعة الشهر الأول',
      registrationFee: 'رسوم التسجيل (مرة واحدة)',
      regAlreadyPaidTitle: 'تم دفع رسوم التسجيل سابقاً',
      regAlreadyPaidBody: 'لقد قمت بدفع رسوم التسجيل لمرة واحدة مع أول تسجيل لك.',
      totalDue: 'الإجمالي المستحق',
      paymentInfo: 'معلومات الدفع',
      paymentInfoBody: 'لإكمال التسجيل، يرجى الدفع باستخدام إحدى الطرق أدناه. سيتم حجز مقعدك بعد تأكيد الدفع.',
      bankTransfer: 'تحويل بنكي',
      bankTransferNote: 'يرجى استخدام اسمك الكامل وعنوان العنصر كمرجع للدفع.',
      bank: 'البنك',
      rib: 'RIB',
      iban: 'IBAN',
      beneficiary: 'المستفيد',
      reference: 'المرجع',
      inPersonPayment: 'الدفع في المركز',
      inPersonPaymentBody: 'يمكنك أيضاً الدفع مباشرة في مكتب الاستقبال لدينا.',
      processing: 'جارٍ المعالجة...',
      confirmRequest: 'تأكيد طلب التسجيل',
      loadingConfirm: 'جارٍ تحميل التأكيد...',
      errorNoGroup: 'خطأ: لم يتم العثور على معرف المجموعة. يرجى إعادة اختيار خيارك.',
      errorGeneric: 'حدث خطأ أثناء معالجة تسجيلك. حاول مرة أخرى.'
    },
    nav: {
      courses: 'الدورات',
      revisions: 'المراجعات',
      examensTestDaF: 'اختبارات TestDaF',
      finalExamLink: 'الاختبار النهائي',
      installApp: 'تثبيت التطبيق',
      dashboard: 'لوحة التحكم',
      schedule: 'الجدول',
      profile: 'الملف الشخصي',
      myEnrollments: 'تسجيلاتي',
      monthlyPayments: 'المدفوعات الشهرية',
      login: 'تسجيل الدخول',
      signup: 'إنشاء حساب',
      logout: 'تسجيل الخروج',
      loggingOut: 'جاري تسجيل الخروج...',
      settings: 'الإعدادات',
    },
    schedule: {
      titleCompany: 'جدول الشركة الكامل',
      titleTeaching: 'جدولي التدريسي',
      titleStudent: 'جدولي الدراسي',
      loadingData: 'جارٍ تحميل بيانات الجدول...',
      noEventsForDay: 'لا توجد أحداث مجدولة ليوم {{day}}.',
      cancelled: 'ملغاة',
      sessionCancelled: 'هذه الحصة ملغاة',
      reinstateSession: 'إعادة تفعيل الحصة',
      cancelSession: 'إلغاء الحصة',
      instructorShort: 'المعلم:',
      refreshing: 'جارٍ التحديث...',
      refreshDisplay: 'تحديث العرض',
      filters: {
        studentName: 'اسم الطالب',
        studentPlaceholder: 'مثال: محمد علي',
        instructor: 'المدرس',
        allInstructors: 'كلّ المدرسين',
        sessionType: 'نوع الحصة',
        allTypes: 'كل الأنواع',
        nSelected: '{{n}} مختار/ـة',
        nav: {
          courses: 'Cours',
          revisions: 'Révisions',
          examensTestDaF: 'Examens TestDaF',
          finalExamLink: 'Examen final',
          installApp: 'Installer l\'application',
          dashboard: 'Tableau de bord',
          schedule: 'Emploi du temps',
          profile: 'Profil',
          myEnrollments: 'Mes inscriptions',
          monthlyPayments: 'Paiements mensuels',
          login: 'Connexion',
          signup: 'Créer un compte',
          logout: 'Déconnexion',
          loggingOut: 'Déconnexion en cours...',
          settings: 'Paramètres',
        },
        Saturdays: 'السبت',
        Sundays: 'الأحد'
      },
      modal: {
        date: 'التاريخ',
        time: 'الوقت',
        instructor: 'المدرس',
        joinSession: 'انضمام إلى الحصة',
        addEditLink: 'إضافة/تعديل رابط الحصة',
        enrolledStudents: 'الطلاب المسجلون ({{count}})',
        noStudents: 'لا يوجد طلاب مسجلون في هذه الحصة.',
        close: 'إغلاق',
        sessionLink: 'رابط الحصة',
        forOn: 'لـ {{title}} بتاريخ {{date}}',
        meetingUrl: 'رابط الاجتماع',
        meetingUrlPlaceholder: 'https://meet.google.com/...',
        removeOverrideHint: 'اتركه فارغاً لإزالة الرابط لهذا اليوم.',
        cancel: 'إلغاء',
        saveLink: 'حفظ الرابط'
      },
      confirm: {
        reactivateTitle: 'إعادة تفعيل الحصة',
        cancelTitle: 'إلغاء الحصة',
        reactivateMessage: 'هل تريد إعادة تفعيل هذه الحصة؟\n\n{{title}}\n{{date}} - {{time}}',
        cancelMessage: 'هل تريد إلغاء هذه الحصة؟\n\n{{title}}\n{{date}} - {{time}}',
        reactivateButton: 'إعادة تفعيل',
        confirmButton: 'تأكيد',
        processing: 'جارٍ المعالجة...',
        error: 'خطأ:',
        pleaseWait: 'يرجى الانتظار'
      }
    }
    ,
    dashboard: {
      student: {
        loading: 'جارٍ تحميل لوحة التحكم...',
        loadingData: 'جارٍ تحميل بيانات لوحة التحكم...',
        welcomeBackShort: 'مرحباً، {{name}}!',
        subtitle: 'إليك ملخص أنشطتك.',
        cancelledTitle: 'الحصص الملغاة',
        cancelledCount: '{{count}} ملغاة',
        pendingPaymentRequired: 'الدفع قيد الانتظار',
        enrollmentCount: '{{count}} تسجيل',
        inProgress: 'قيد التنفيذ:',
        upNext: 'التالي:',
        sessionCancelled: 'الحصة ملغاة',
        noUpcomingTitle: 'لا توجد حصص قادمة',
        noUpcomingBody: 'تحقق لاحقاً أو اعرض الجدول كاملاً.',
        todaySchedule: 'جدول اليوم',
        noSessionsToday: 'لا توجد حصص مجدولة لليوم.',
        stats: {
          activeEnrollments: 'التسجيلات النشطة',
          pendingEnrollments: 'التسجيلات قيد الانتظار',
          pendingPayments: 'المدفوعات المعلقة'
        },
        activeEnrollmentsTitle: 'التسجيلات النشطة',
        viewAll: 'عرض الكل →',
        noActiveEnrollments: 'لا توجد لديك تسجيلات نشطة.',
        manageAllPayments: 'إدارة جميع المدفوعات',
        status: { inProgress: 'قيد التقدم' }
      }
    }
  },
  de: {
    app: { name: 'Alingua Academy' },
    loading: { loading: 'Wird geladen...' },
    common: {
      back: 'Zurück',
      backToHome: 'Zurück zur Startseite',
      error: 'Fehler',
      notFound: 'Nicht gefunden',
      instructor: 'Dozent',
      unavailable: 'Nicht verfügbar',
      full: 'Voll',
      inactive: 'Inaktiv',
      enroll: 'Anmelden',
      close: 'Schließen',
      ok: 'OK',
      status: { pending: 'Ausstehend', active: 'Aktiv', cancelled: 'Storniert' },
      pricePerMonth: '{{price}} MAD / Monat',
      monthsDuration: 'Dauer (Monate)',
      sessionsPerMonth: 'Sitzungen pro Monat',
      search: 'Suche {{title}}...',
      loadingList: 'Lade {{title}}...'
    },
    courses: {
      inPerson: 'Präsenzkurse',
      online: 'Online-Kurse',
      noneForQuery: 'Keine Kurse für "{{q}}" gefunden.',
      noneInCategory: 'In dieser Kategorie sind derzeit keine Kurse verfügbar.',
      backToCourses: 'Zurück zu den Kursen',
      backToAll: 'Zurück zu allen Kursen',
      notFoundTitle: 'Kurs nicht gefunden',
      notFoundBody: 'Entschuldigung, wir konnten den gesuchten Kurs nicht finden.',
      scheduleGroups: 'Stundenplan & Gruppen'
    },
    revisionsPg: {
      title: 'Revisionssitzungen',
      searchPlaceholder: 'Revisionssitzungen suchen...',
      loading: 'Lade Revisionssitzungen...',
      noneForQuery: 'Keine Revisionssitzungen für "{{q}}" gefunden.',
      noneAvailable: 'Zurzeit sind keine Revisionssitzungen verfügbar.',
      backToRevisions: 'Zurück zu Revisionssitzungen',
      backToAll: 'Zurück zu allen Revisionssitzungen',
      loadingOne: 'Lade Revision...',
      notFoundTitle: 'Revision nicht gefunden',
      notFoundBody: 'Entschuldigung, die angeforderte Revision wurde nicht gefunden.',
      scheduleEnrollment: 'Stundenplan & Anmeldung',
      yourPaymentStatus: 'Ihr Zahlungsstatus'
    },
    install: {
      iosTitle: 'Installiere {{app}} auf dem iPhone',
      iosIntro: 'Folgen Sie diesen Schritten, um die App dem Home-Bildschirm hinzuzufügen:',
      iosSteps: [
        'Öffnen Sie diese Seite in Safari (nicht in einem Drittanbieter-Browser).',
        'Tippen Sie auf die Teilen-Schaltfläche (Quadrat mit Pfeil nach oben).',
        'Scrollen Sie im Teilen-Menü und wählen Sie "Zum Home-Bildschirm hinzufügen".',
        'Tippen Sie oben rechts auf "Hinzufügen" zur Bestätigung.'
      ],
      androidTitle: 'Installiere {{app}} auf Android',
      androidIntro: 'Wenn Ihr Browser keine Installationsaufforderung anzeigt, führen Sie diese manuellen Schritte aus:',
      androidSteps: [
        'Öffnen Sie diese Seite in Google Chrome für beste Ergebnisse.',
        'Tippen Sie auf das Browser-Menü (drei Punkte ⋮) oben rechts.',
        'Wählen Sie "Zum Startbildschirm hinzufügen" oder "App installieren".',
        'Tippen Sie auf "Hinzufügen" zur Bestätigung; die App erscheint auf Ihrem Startbildschirm.'
      ],
      androidXiaomiNote: 'Hinweis: Der integrierte Browser von Xiaomi und einige OEM-Browser unterstützen möglicherweise keine automatische PWA-Installation. Wenn Sie "Zum Startbildschirm hinzufügen" nicht sehen, versuchen Sie es in Google Chrome.',
      close: 'Schließen',
      notAvailable: 'Installation in diesem Browser/Profil nicht verfügbar. Bitte prüfen Sie Ihre Browsereinstellungen oder versuchen Sie es in einem unterstützten Browser (Chrome).',
      promptFailed: 'Installationsaufforderung fehlgeschlagen: {{error}}'
    },
    landing: {
      title: 'Entwickle deine Fähigkeiten',
      subtitle: 'Wähle deine Lernmethode und starte noch heute.',
      installButton: 'App installieren',
      cards: {
        inPerson: { title: 'Präsenzkurse', desc: 'Nehmen Sie an interaktiven Kursen in unseren modernen Räumlichkeiten mit Expert:innen teil.' },
        online: { title: 'Online-Kurse', desc: 'Lernen Sie in Ihrem Tempo, überall mit 24/7 Zugriff auf unsere Ressourcen.' },
        revisions: { title: 'Revisionssitzungen', desc: 'Bereiten Sie sich mit gezielten Wiederholungssitzungen auf Ihre Prüfungen vor.' }
      }
    },
    testFinal: {
      hero: {
        titleMain: 'TestDaF-',
        titleHighlight: 'Prüfungen',
        subtitle: 'Verpassen Sie nicht die nächsten Prüfungstermine!',
        ctaContact: 'Kontakt',
        ctaRegister: 'Anmelden'
      },
      stats: {
        qualifiedTeachers: 'Qualifizierte Lehrkräfte',
        highQualityCourses: 'Hochwertige Sprachkurse',
        interactiveMethods: 'Interaktive Unterrichtsmethoden',
        trainedStudents: 'Ausgebildete Studierende',
        variedCourses: 'Vielfältige Kurse',
        scheduleFlexibility: 'Flexible Zeitpläne'
      },
      exams: {
        title: 'Melden Sie sich für die kommenden Prüfungen an!',
        loading: 'Wird geladen...',
        invalidData: 'Prüfungen sind vorhanden, aber "final_exam_label" oder "final_exam_link" fehlen.',
        none: 'Keine Prüfungen verfügbar',
        loadError: 'Prüfungen konnten nicht geladen werden'
      },
      cards: {
        testdaf: {
          title: 'Pass für das Studium in Deutschland',
          subtitle: 'Anerkannte Zertifizierung:',
          bullet1: 'Niveau B2 – C1 GER.',
          bullet2: 'Von allen Hochschulen in Deutschland anerkannt.'
        },
        onset: {
          title: 'Flexible Kompetenzbewertung',
          subtitle: 'Adaptiver Online-Test:',
          bullet1: 'Bewertet Lese- und Hörverstehen.',
          bullet2: 'Niveaus A2 bis B2 GER.'
        },
        dmat: {
          title: 'Bewerten Sie Ihr Potenzial für Masterstudien',
          bullet1: 'Gezielte Bewertung je Fachrichtung.',
          bullet2: 'Hilft, die geeignetsten Kandidat:innen zu identifizieren.'
        },
        testas: {
          title: 'Schlüssel zu einem passenden Studienweg',
          bullet1: 'Erleichtert den Zugang zu deutschen Hochschulen',
          bullet2: 'Optimiert Ihre Zulassungschancen'
        }
      },
      ctaSection: {
        title: 'Schließen Sie sich jetzt unseren Kandidat:innen an!',
        preparationCardTitle: 'Starten Sie noch heute mit der Vorbereitung!',
        examCardTitle: 'Melden Sie sich zu den Prüfungen an!',
        prepareButton: 'Vorbereiten',
        registerButton: 'Anmelden'
      },
      footer: {
        description: 'Die Alingua Academy bietet Ihnen hochwertige Sprachkurse. Unsere Programme sind zugänglich, motivierend und werden von erfahrenen Lehrkräften geleitet.',
        quickLinksTitle: 'Schnelllinks',
        contactTitle: 'Unsere Kontaktdaten',
        addressLine1: 'Route des Abattoirs Résidence El Jawhara, 2. Etage Nr. 19',
        addressLine2: 'Av. Mohamed 5, Center d’Affaires Talha, Diour Marrakech',
        phone: '07 20 97 55 25',
        email: 'info@alingua.ma',
        bottomNote: 'Alingua Academy © Website entwickelt von Go Brand, Agentur für digitales Marketing'
      }
    },
    components: {
      card: {
        learnMore: 'Mehr erfahren'
      }
    },
    auth: {
      loginTitle: 'Anmelden',
      email: 'E-Mail',
      password: 'Passwort',
      submitLogin: 'Anmelden',
      submittingLogin: 'Anmeldung...',
      waitLogin: 'Bitte warten, während wir Ihre Zugangsdaten prüfen...',
      preloading: 'Daten werden geladen...',
      noAccount: 'Noch kein Konto?',
      signUp: 'Registrieren',
      resetTitle: 'Passwort zurücksetzen',
      resetIntro: 'Geben Sie Ihre E-Mail-Adresse ein und wir senden Anweisungen zum Zurücksetzen.',
      emailPlaceholder: 'name@beispiel.de',
      cancel: 'Abbrechen',
      sendInstructions: 'Anweisungen senden',
      signupBannerTitle: 'Vervollständigen Sie Ihr Profil, um sich anzumelden',
      signupBannerAlt: 'Schon ein Konto?',
      loginLink: 'Anmelden',
      signupTitle: 'Erstelle dein Konto',
      uploading: 'Hochladen...',
      changePhoto: 'Foto ändern',
      uploadPhoto: 'Foto hochladen',
      removePhoto: 'Foto entfernen',
      firstName: 'Vorname',
      lastName: 'Nachname',
      dob: 'Geburtsdatum',
      nationalId: 'Personalausweisnummer',
      city: 'Stadt',
      phone: 'Telefonnummer',
      emailAddress: 'E-Mail-Adresse',
      submitSignup: 'Konto erstellen',
      creatingAccount: 'Konto wird erstellt...',
      uploadingPhoto: 'Foto wird hochgeladen...'
    },
    myEnrollments: {
      title: 'Meine Anmeldungen',
      loading: 'Lade Anmeldungen...',
      tabs: { inPerson: 'Präsenzkurse', online: 'Online-Kurse', revisions: 'Revisionssitzungen' },
      emptyCategory: 'Sie haben keine Anmeldungen in dieser Kategorie.',
      enrolledOn: 'Angemeldet am:',
      progress: 'Fortschritt',
      paidCount: '{{paid}}/{{total}} bezahlt',
      pendingConfirmation: 'Anmeldung wartet auf Zahlungsbestätigung.',
      pendingFirstMonth: 'Anmeldung wartet auf Zahlung des ersten Monats.',
      includesRegFee: '(inkl. {{fee}} MAD Anmeldegebühr)',
      uploadFailedTitle: 'Upload fehlgeschlagen',
      uploadSuccessTitle: 'Upload erfolgreich',
      uploadNoPending: 'Keine ausstehende Zahlung für diese Anmeldung gefunden.',
      uploadSuccessMessage: 'Zahlungsnachweis "{{file}}" erfolgreich hochgeladen! Ihre Zahlung wartet auf Bestätigung.',
      uploadGenericError: 'Hochladen des Zahlungsnachweises fehlgeschlagen. Bitte versuchen Sie es erneut.',
      actions: { uploadProofMonth1: 'Nachweis hochladen (Monat 1)', manageMonthlyPayments: 'Monatliche Zahlungen verwalten', cancelEnrollment: 'Anmeldung stornieren' },
      emptyAll: { noActiveTitle: 'Keine aktiven Anmeldungen', noActiveBody: 'Sie haben derzeit keine aktiven oder ausstehenden Anmeldungen.', browseCourses: 'Verfügbare Kurse durchsuchen' },
      confirmCancel: 'Sind Sie sicher, dass Sie diese Anmeldung stornieren möchten? Diese Aktion kann nicht rückgängig gemacht werden.'
    },
    monthlyPayments: {
      title: 'Monatliche Zahlungen verwalten',
      activeSince: 'Aktiv seit:',
      monthN: 'Monat {{n}}',
      payNow: 'Jetzt bezahlen',
      empty: 'Sie haben keine aktiven Anmeldungen mit wiederkehrenden Zahlungen.',
      status: { paid: 'Bezahlt', pending: 'Ausstehend', due: 'Fällig', locked: 'Gesperrt' },
      submittedTitle: 'Zahlungsnachweis gesendet',
      submittedMsg: 'Nachweis "{{file}}" für Monat {{month}} erfolgreich gesendet! Ihre Zahlung wartet auf Bestätigung.',
      failedTitle: 'Zahlungsübermittlung fehlgeschlagen',
      failedMsg: 'Fehler beim Senden des Zahlungsnachweises. Bitte versuchen Sie es erneut.'
    },
    profile: {
      loading: 'Profil wird geladen...',
      welcomeBack: 'Willkommen zurück, {{name}}!',
      subtitle: 'Hier ist Ihr persönliches Dashboard.',
      personalInfo: 'Persönliche Informationen',
      edit: 'Bearbeiten',
      save: 'Speichern',
      saving: 'Speichern...',
      updateSuccess: 'Profil erfolgreich aktualisiert!',
      changeEmail: 'E-Mail-Adresse ändern',
      changePassword: 'Passwort ändern',
      summary: { title: 'Anmeldeübersicht', total: 'Gesamt', active: 'Aktiv', pending: 'Ausstehend', viewAll: 'Alle Anmeldungen anzeigen' },
      payments: { title: 'Zahlungsverlauf', paidOn: 'Bezahlt am:', none: 'Keine abgeschlossenen Zahlungen gefunden.', paymentNumber: 'Zahlung #{{n}}', course: 'Kurs', revision: 'Revision', enrollment: 'Anmeldung', group: 'Gruppe' }
    },
    confirmation: {
      title: 'Bestätigen Sie Ihre Anmeldung',
      details: 'Details',
      enrollingIn: 'Sie melden sich an für:',
      firstMonthPayment: 'Zahlung des ersten Monats',
      registrationFee: 'Anmeldegebühr (einmalig)',
      regAlreadyPaidTitle: 'Anmeldegebühr bereits bezahlt',
      regAlreadyPaidBody: 'Sie haben die einmalige Anmeldegebühr bereits bei Ihrer ersten Anmeldung bezahlt.',
      totalDue: 'Fälliger Gesamtbetrag',
      paymentInfo: 'Zahlungsinformationen',
      paymentInfoBody: 'Um Ihre Anmeldung abzuschließen, tätigen Sie bitte die Zahlung mit einer der untenstehenden Methoden. Ihr Platz wird nach Bestätigung der Zahlung reserviert.',
      bankTransfer: 'Banküberweisung',
      bankTransferNote: 'Bitte verwenden Sie Ihren vollständigen Namen und den Titel des Kurses als Zahlungsreferenz.',
      bank: 'Bank',
      rib: 'RIB',
      iban: 'IBAN',
      beneficiary: 'Begünstigter',
      reference: 'Referenz',
      inPersonPayment: 'Zahlung vor Ort',
      inPersonPaymentBody: 'Sie können auch direkt an der Rezeption unseres Zentrums bezahlen.',
      processing: 'Wird verarbeitet...',
      confirmRequest: 'Anmeldeanfrage bestätigen',
      loadingConfirm: 'Bestätigung wird geladen...',
      errorNoGroup: 'Fehler: Keine Gruppen-ID gefunden. Bitte wählen Sie Ihre Option erneut.',
      errorGeneric: 'Bei der Verarbeitung Ihrer Anmeldung ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.'
    },
    nav: {
      courses: 'Kurse',
      revisions: 'Wiederholungen',
      examensTestDaF: 'TestDaF Prüfungen',
      finalExamLink: 'Abschlussprüfung',
      installApp: 'App installieren',
      dashboard: 'Dashboard',
      schedule: 'Zeitplan',
      profile: 'Profil',
      myEnrollments: 'Meine Anmeldungen',
      monthlyPayments: 'Monatliche Zahlungen',
      login: 'Anmelden',
      signup: 'Registrieren',
      logout: 'Abmelden',
      loggingOut: 'Abmelden...'
    },
    schedule: {
      titleCompany: 'Gesamter Firmenzeitplan',
      titleTeaching: 'Mein Lehrzeitplan',
      titleStudent: 'Mein Stundenplan',
      loadingData: 'Lade Zeitplandaten...',
      noEventsForDay: 'Für {{day}} sind keine Ereignisse geplant.',
      cancelled: 'STORNIERT',
      sessionCancelled: 'DIESE SITZUNG WURDE STORNIERT',
      reinstateSession: 'Sitzung reaktivieren',
      cancelSession: 'Sitzung stornieren',
      instructorShort: 'Doz.:',
      refreshing: 'Aktualisiere...',
      refreshDisplay: 'Anzeige aktualisieren',
      filters: {
        studentName: 'Name des Studierenden',
        studentPlaceholder: 'z. B. Max Mustermann',
        instructor: 'Dozent',
        allInstructors: 'Alle Dozenten',
        sessionType: 'Sitzungstyp',
        allTypes: 'Alle Typen',
        nSelected: '{{n}} ausgewählt',
        types: { online: 'Online', inPerson: 'Präsenz', both: 'Beide (Schriftlich & Mündlich)' },
        showCurrentOnly: 'Nur aktuelle Ereignisse anzeigen',
        desktopDayView: 'Tagesansicht (PC)',
        reset: 'Filter zurücksetzen',
        group: { course: 'Kurs', revision: 'Revision' }
      },
      days: { Mondays: 'Montag', Tuesdays: 'Dienstag', Wednesdays: 'Mittwoch', Thursdays: 'Donnerstag', Fridays: 'Freitag', Saturdays: 'Samstag', Sundays: 'Sonntag' },
      modal: {
        date: 'Datum', time: 'Uhrzeit', instructor: 'Dozent', joinSession: 'Sitzung beitreten', addEditLink: 'Link hinzufügen/bearbeiten',
        enrolledStudents: 'Eingeschriebene Studierende ({{count}})', noStudents: 'Keine Studierenden für diese Sitzung eingeschrieben.', close: 'Schließen', sessionLink: 'Sitzungslink',
        forOn: 'Für {{title}} am {{date}}', meetingUrl: 'Meeting-URL', meetingUrlPlaceholder: 'https://meet.google.com/...', removeOverrideHint: 'Leer lassen, um den Tagesüberschreibungslink zu entfernen.', cancel: 'Abbrechen', saveLink: 'Link speichern'
      },
      confirm: {
        reactivateTitle: 'Sitzung reaktivieren', cancelTitle: 'Sitzung stornieren',
  reactivateMessage: 'Diese Sitzung reaktivieren?\n\n{{title}}\n{{date}} - {{time}}',
  cancelMessage: 'Diese Sitzung stornieren?\n\n{{title}}\n{{date}} - {{time}}',
        reactivateButton: 'Reaktivieren', confirmButton: 'Bestätigen', processing: 'Wird verarbeitet...', error: 'Fehler:', pleaseWait: 'Bitte warten'
      }
    },
    dashboard: {
      student: {
        loading: 'Dashboard wird geladen...',
        loadingData: 'Lade Dashboard-Daten...',
        welcomeBackShort: 'Willkommen, {{name}}!',
        subtitle: 'Hier ist eine Zusammenfassung Ihrer Aktivitäten.',
        cancelledTitle: 'Stornierte Sitzungen',
        cancelledCount: '{{count}} storniert',
        pendingPaymentRequired: 'Zahlung ausstehend',
        enrollmentCount: '{{count}} Anmeldungen',
        inProgress: 'In Bearbeitung:', upNext: 'Als Nächstes:', sessionCancelled: 'Sitzung storniert',
        noUpcomingTitle: 'Keine anstehenden Sitzungen', noUpcomingBody: 'Schauen Sie später noch einmal vorbei oder prüfen Sie Ihren gesamten Zeitplan.',
        todaySchedule: 'Heute im Zeitplan', noSessionsToday: 'Heute sind keine Sitzungen geplant.',
        stats: { activeEnrollments: 'Aktive Anmeldungen', pendingEnrollments: 'Ausstehende Anmeldungen', pendingPayments: 'Ausstehende Zahlungen' },
        activeEnrollmentsTitle: 'Aktive Anmeldungen', viewAll: 'Alle anzeigen →', noActiveEnrollments: 'Sie haben keine aktiven Anmeldungen.', manageAllPayments: 'Alle Zahlungen verwalten', status: { inProgress: 'In Bearbeitung' }
      }
    }
  }
};

export function getNested(dict: Dict, path: string): string | undefined {
  const parts = path.split('.');
  let cur: any = dict;
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in cur) {
      cur = cur[p];
    } else {
      return undefined;
    }
  }
  return typeof cur === 'string' ? cur : undefined;
}
