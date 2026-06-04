<template>
  <div class="px-10 py-5">
    <!-- Using Bootstrap row and matching gutter spacing grid for consistent heights -->
    <div class="row g-3 justify-content-center">
      <div 
        v-for="(course, index) in activeDashboardCourses" 
        :key="index"
        class="col-12 col-md-4 col-lg-3 d-flex align-items-stretch"
      >
        <!-- w-100 lets the card container expand to fill the flex container's stretched height -->
        <CourseCard 
          :id="index"
          :title="course.courseName"
          :hours="extractHours(course.courseName)"
          :price="getCoursePrice(course.courseName)" 
          :badge="getBadgeByStatus(course.status)"
          :expired="isCourseExpired(course.expirationDate)"
          :image="getRandomCourseImage(index)"
          details-url="#"
          @purchase="handleDashboardPurchase(course)"
          class="w-100"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CourseCard from '~/components/dashboard/card.vue'

const transcriptHeaders = ref([
  { label: 'Course Name', key: 'courseName' },
  { label: 'Status', key: 'status' },
  { label: 'Start Date', key: 'startDate' },
  { label: 'Completion', key: 'completion' },
  { label: 'Time To Complete', key: 'timeToComplete', align: 'center' },
  { label: 'Expiration Date', key: 'expirationDate' },
  { label: 'Progress', key: 'progress' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transcripts = ref([
  { courseName: 'Legal Update II (2026-2027) Course #42040 4 Hours CE Credit', status: 'UnEnrolled', startDate: 'Jan 31, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jan 31, 2027', progress: 0 },
  { courseName: 'Legal Update I (2026-2027) Course #42039 4 Hours CE Credit', status: 'UnEnrolled', startDate: 'Jan 21, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jan 21, 2027', progress: 0 },
  { courseName: 'Principles of Real Estate II 122', status: 'InProgress', startDate: 'Aug 05, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Sep 1, 2026', progress: 67 },
  { courseName: 'Real Estate Practices', status: 'UnEnrolled', startDate: 'Jan 31, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jul 22, 2026', progress: 2 },
  { courseName: 'APRIL PL TEST COURSE', status: 'InProgress', startDate: 'Jan 21, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jun 2, 2026', progress: 44 },
  { courseName: 'Texas Real Estate Brokerage 751', status: 'Completed', startDate: 'Jan 05, 2026', completion: 'Apr 30, 2027', timeToComplete: '0.00', expirationDate: 'Apr 15, 2026', progress: 100 }
])

const transactionHeaders = ref([
  { label: 'Invoice #', key: 'invoice' },
  { label: 'Products', key: 'products' },
  { label: 'Transaction Amount', key: 'amount' },
  { label: 'Transaction Date', key: 'date' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transactions = ref([
  { invoice: 'INV-7687', products: 'August 2018 Test - Texas Real Estate Brokerage 751', amount: '$2.00', date: 'Apr 28, 2026' },
  { invoice: '3205', products: 'Legal Update II (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 31, 2026' },
  { invoice: '3204', products: 'Legal Update I (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 21, 2026' },
  { invoice: '2995', products: 'Proctoring for course Texas Law of Contracts 1251', amount: '$15.00', date: 'Nov 17, 2025' },
  { invoice: '1944', products: 'Texas Law of Contracts 1251', amount: '$15.00', date: 'Aug 20, 2025' }
])

const activeDashboardCourses = computed(() => {
  return transcripts.value.slice(0, 3)
})

const extractHours = (courseName) => {
  const match = courseName.match(/(\d+)\s*Hour/i)
  if (match) return match[1]
  if (courseName.includes('Principles')) return 30
  if (courseName.includes('Brokerage')) return 30
  return 4
}

const getCoursePrice = (courseName) => {
  const simplifiedName = courseName.split('Course')[0].trim()
  const foundTransaction = transactions.value.find(t => 
    t.products.toLowerCase().includes(simplifiedName.toLowerCase())
  )
  return foundTransaction ? foundTransaction.amount.replace('$', '') : '29.00'
}

const getBadgeByStatus = (status) => {
  if (status === 'InProgress') return 'New'
  if (status === 'Completed') return 'Platinum'
  return 'Sale'
}

const isCourseExpired = (expirationStr) => {
  const expirationDate = new Date(expirationStr)
  const today = new Date()
  return expirationDate < today
}

const getRandomCourseImage = (index) => {
  const images = [
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&h=225&q=80',
    'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=400&h=225&q=80',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&h=225&q=80'
  ]
  return images[index % images.length]
}

const handleDashboardPurchase = (course) => {
  console.log('Routing purchase execution for item:', course.courseName)
}
</script>