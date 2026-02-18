const BASE_URL = "http://127.0.0.1:5000";

/* ===========================
   CUSTOMERS
=========================== */

async function loadCustomers() {
    try {
        const res = await fetch(`${BASE_URL}/customers`);
        const customers = await res.json();

        const table = document.getElementById("customerTable");
        if (!table) return;

        table.innerHTML = "";

        customers.forEach(c => {
            table.innerHTML += `
                <tr>
                    <td>${c.customer_id}</td>
                    <td>${c.first_name} ${c.last_name}</td>
                    <td>${c.age}</td>
                    <td>${c.phone}</td>
                    <td>${c.city}</td>
                </tr>
            `;
        });
    } catch (err) {
        console.error("Error loading customers:", err);
    }
}

async function addCustomer() {
    const data = {
        first_name: document.getElementById("first_name").value,
        last_name: document.getElementById("last_name").value,
        age: document.getElementById("age").value,
        phone: document.getElementById("phone").value,
        street: document.getElementById("street").value,
        city: document.getElementById("city").value,
        pincode: document.getElementById("pincode").value
    };

    await fetch(`${BASE_URL}/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    alert("Customer Added Successfully");
    loadCustomers();
}

/* ===========================
   ORDERS
=========================== */

async function loadOrders() {
    try {
        const res = await fetch(`${BASE_URL}/orders`);
        const orders = await res.json();

        const customersRes = await fetch(`${BASE_URL}/customers`);
        const customers = await customersRes.json();

        const table = document.getElementById("orderTable");
        if (!table) return;

        table.innerHTML = "";

        orders.forEach(o => {

            const customer = customers.find(c => c.customer_id === o.customer_id);

            table.innerHTML += `
                <tr>
                    <td>${o.order_id}</td>
                    <td>${customer ? customer.first_name + " " + customer.last_name : "Unknown"}</td>
                    <td>${o.order_date}</td>
                    <td>${o.promised_delivery_date}</td>
                    <td>${o.order_status}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error("Error loading orders:", err);
    }
}

async function addOrder() {
    const data = {
        customer_id: document.getElementById("customer_id").value,
        order_date: document.getElementById("order_date").value,
        promised_delivery_date: document.getElementById("delivery_date").value,
        order_status: document.getElementById("status").value
    };

    await fetch(`${BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    alert("Order Created Successfully");
    loadOrders();
}

/* ===========================
   ORDER ITEMS
=========================== */

async function loadOrderItems() {
    try {
        const res = await fetch(`${BASE_URL}/order-items`);
        const items = await res.json();

        const table = document.getElementById("orderItemTable");
        if (!table) return;

        table.innerHTML = "";

        items.forEach(i => {
            table.innerHTML += `
                <tr>
                    <td>${i.order_item_id}</td>
                    <td>${i.order_id}</td>
                    <td>${i.garment_style}</td>
                    <td>${i.fabric_type}</td>
                    <td>${i.quantity}</td>
                    <td>₹ ${i.price}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error("Error loading order items:", err);
    }
}

async function addOrderItem() {
    const data = {
        order_id: document.getElementById("item_order_id").value,
        garment_style: document.getElementById("garment_style").value,
        fabric_type: document.getElementById("fabric_type").value,
        quantity: document.getElementById("quantity").value,
        price: document.getElementById("price").value
    };

    await fetch(`${BASE_URL}/order-items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    alert("Order Item Added Successfully");
    loadOrderItems();
}

/* ===========================
   ORDER SUMMARY
=========================== */

async function loadSummary() {
    try {
        const res = await fetch(`${BASE_URL}/order-summary`);
        const summary = await res.json();

        const table = document.getElementById("summaryTable");
        if (!table) return;

        table.innerHTML = "";

        summary.forEach(s => {
            table.innerHTML += `
                <tr>
                    <td>${s.order_id}</td>
                    <td>₹ ${s.total_amount}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error("Error loading summary:", err);
    }
}
