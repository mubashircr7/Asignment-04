
        let total = 8;
        let interview = 0;
        let rejected = 0;

    
        function updateDashboard() {
            document.getElementById('totalCount').innerText = total;
            document.getElementById('interviewCount').innerText = interview;
            document.getElementById('rejectedCount').innerText = rejected;
            document.getElementById('jobStatusText').innerText = total + " jobs";
        }


        function handleStatus(cardId, badgeId, newStatus) {
            const card = document.getElementById(cardId);
            const badge = document.getElementById(badgeId);
            const oldStatus = card.getAttribute('data-status');

     
            if (oldStatus === 'interview') interview--;
            if (oldStatus === 'rejected') rejected--;

 
            if (oldStatus === newStatus) {
                card.setAttribute('data-status', 'none');
                badge.innerText = "NOT APPLIED";
                badge.className = "inline-block bg-[#EFF6FF] text-[#3B82F6] px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest mb-4";
            } 
     
            else {
                card.setAttribute('data-status', newStatus);
                if (newStatus === 'interview') {
                    interview++;
                    badge.innerText = "INTERVIEW";
                    badge.className = "inline-block bg-green-100 text-green-600 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest mb-4";
                } else {
                    rejected++;
                    badge.innerText = "REJECTED";
                    badge.className = "inline-block bg-red-100 text-red-600 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest mb-4";
                }
            }
            updateDashboard();
        }

 
        function deleteCard(cardId) {
            const card = document.getElementById(cardId);
            const status = card.getAttribute('data-status');

   
            total--;
            if (status === 'interview') interview--;
            if (status === 'rejected') rejected--;

            card.remove(); 
            updateDashboard();
        }













const allCards = document.querySelectorAll('.job-card');


const emptyState = document.getElementById('emptyState');


document.getElementById('allTab').addEventListener('click', () => {
    filterJobs('all');
});

document.getElementById('interviewTab').addEventListener('click', () => {
    filterJobs('interview');
});

document.getElementById('rejectedTab').addEventListener('click', () => {
    filterJobs('rejected');
});

function filterJobs(type) {
    let count = 0;

    allCards.forEach(card => {
        const status = card.getAttribute('data-status');

        if (type === 'all' || status === type) {
            card.style.display = 'block';
            count++;
        } else {
            card.style.display = 'none';
        }
    });

    if (count === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }
}