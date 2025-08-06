function login() {
    const role = document.getElementById('role').value;
    if (role === 'company') {
        window.location.href = 'company.html';
    } else {
        window.location.href = 'vendor.html';
    }
}

let companyBookings = [];
let vendorRequests = [];

document.addEventListener('DOMContentLoaded', () =>{
    const bookingForm = document.getElementById('bookingform');
    if(bookingForm) {
        bookingForm.addEventListener('submit', e => {
            e.preventDefault();
            const guest = document.getElementById('guestName').value;
            const pickup = document.getElementById('pickup').value;
            const dropoff= document.getElementById('dropoff').value;
            const datetrip = document.getElementById('tripDate').value;
            const time = document.getElementById('tripTime').value;
            const vehicle = document.getElementById('vehicleType').value;

            const newBooking = {
                id: companyBookings.length +1,
                guest, pickup, dropoff, date, time, vehicle,
                status: 'Pending'
            };
            companyBookings.push(newBooking);
            vendorRequests.push(newBooking);
            
            renderCompanyBookings();
            alert('Booking Created!');
            bookingForm.reset();  
        });
    }
    renderCompanyBookings();
    renderVendorRequests();
});

function renderCompanyBookings() {
    const table = document.querySelector('#companyBookings tbody');
    if(!table) return;
    table.innerHTML='';
    companyBookings.forEach(b => {
        table.innerHTML += `
        <tr>
            <td>${b.id}</td>
            <td>${b.guest}</td>
            <td>${b.pickup}</td>
            <td>${b.dropoff}</td>
            <td>${b.date} ${b.time}</td>
            <td>${b.status}</td>
        </tr>
        `;
    });
}

function renderVendorRequests() {
    const table = document.querySelector('#vendorRequests tbody');
    if(!table) return;
    table.innerHTML = '';
    vendorRequests.forEach(b => {
        table.innerHTML += `
        <tr>
            <td>${b.id}</td>
            <td>${b.guest}</td>
            <td>${b.pickup}</td>
            <td>${b.dropoff}</td>
            <td>${b.date}</td>
            <td>
            <button onclick="acceptBookings(${b.id})">Accept</button>
            <button onclick="rejectBookings(${b.id})">Reject</button>
            </td>
        </tr>
        `;
    });
}

function acceptBookings(id) {
    const booking = companyBookings.find(b => b.id === id);
    if(booking) booking.status = 'Accepted';
    renderCompanyBookings();
    alert(`Booking #${id} accpected`);
}

function rejectBookings(id) {
    const booking = companyBookings.find(b => b.id === id);
    if(booking) booking.status = 'Rejected';
    renderCompanyBookings();
    alert(`Booking #${id} rejected`);
}

let drivers = [];
document.addEventListener('DOMContentLoaded', () => {
    const driverForm = document.getElementById('driverForm');
    if(driverForm) {
        driverForm.addEventListener('submit', e => {
            e.preventDefault();
            drivers.push({
                name: driverName.value,
                license: licenseNo.value,
                vehicle: vehicleAssign.value,
                phone: phone.value
            });
            renderDrivers();
            driverForm.reset();
        });
        renderDrivers();
    }

    const vehicleForm  = document.getElementById('vehicleForm');
    if (vehicleForm) {
        vehicleForm.addEventListener('submit', e => {
            e.preventDefault();
            vehicles.push({
                type: vehicleType.value,
                plate: plateNumber.value,
                model: model.value
            });
            renderVehicles();
            vehicleForm.reset();
        });
        renderVehicles();
    }

    const invoiceForm = document.getElementById('invoiceForm');
    if (invoiceForm) {
        invoiceForm.addEventListener('submit', e => {
            e.preventDefault();
            invoices.push({
                id: invoices.length + 1,
                booking: bookingRef.value,
                amount: amount.value,
                status: 'Pending'
            });
            renderInvoices();
        invoiceForm.reset();
        });
        renderInvoices();
    }
});

function renderDrivers() {
    const tbody = document.querySelector('#driversTable tbody');
    if(!tbody) return;
    tbody.innerHTML = '';
    drivers.forEach ((d,i) => {
        tbody.innerHTML += `
        <tr>
            <td>${d.name}</td>
            <td>${d.license}</td>
            <td>${d.vehicle}</td>
            <td>${d.phone}</td>
            <td><button onclick="removeDriver(${i})">Remove</button></td>
        </tr>`;
    });
}

function removeDrivers(i) {
    drivers.splice(i,1);
    renderDrivers();
}

let vehicles = [];
function renderVehicles() {
    const tbody = document.querySelector('#vehicleTable tbody');
    if(!tbody) return;
    tbody.innerHTML = '';
    vehicles.forEach((v,i) => {
        tbody.innerHTML += `
        <tr>
            <td>${v.type}</td>
            <td>${v.plate}</td>
            <td>${v.model}</td>
            <td><button onclick="removeVehicle(${i})">Remove</button></td>
            <tr>`;
    });
}

function removeVehicle(i) {
    vehicles.splice(i,1);
    removeVehicle();
}

let invoice = [];
function renderInvoices() {
    const tbody = document.querySelector('#InvoicesTable tbody');
    if(!tbody) return;
    tbody.innerHTML = '';
    invoices.forEach(inv => {
        tbody.innerHtml += `
        <tr>
            <td>${inv.id}</td>
            <td>${inv.booking}</td>
            <td>${inv.amount}</td>
            <td>${inv.status}</td>
            <tr>`;
    });
}