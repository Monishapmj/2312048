# Notification System Design


# Stage 1

## REST API Design

The notification system should allow users to view notifications, filter them, and mark them as read. The following APIs are sufficient for the current requirements.

### 1. Get Notifications

**GET** `/notifications`

#### Query Parameters

| Parameter | Description |
|-----------|-------------|
| page | Current page number |
| limit | Number of records |
| notification_type | Event / Result / Placement |

Example

```
GET /notifications?page=1&limit=10
```

Response

```json
{
  "notifications": [
    {
      "id": "1",
      "type": "Placement",
      "message": "ABC Company started hiring",
      "timestamp": "2026-04-22T17:49:42Z",
      "isRead": false
    }
  ],
  "page": 1,
  "totalPages": 5
}
```


### 2. Get Priority Notifications

**GET**

```
/notifications/priority
```

Optional query

```
limit=10
```

Response

```json
{
  "notifications":[]
}
```

---

### 3. Mark Notification as Read

**PATCH**

```
/notifications/{id}
```

Request

```json
{
  "isRead": true
}
```

Response

```json
{
  "message":"Notification updated"
}
```

---

### Headers

```
Authorization: Bearer <token>
Content-Type: application/json
```

---

### Real-time Notifications

For future improvements, WebSocket or Server-Sent Events (SSE) can be used so that users receive new notifications immediately without refreshing the page.

---

# Stage 2

## Database Design

Since notifications have a fixed structure and relationships with students, I would use a relational database like PostgreSQL.

### notifications

| Column | Type |
|---------|------|
| id | UUID |
| studentId | UUID |
| notificationType | ENUM |
| message | TEXT |
| isRead | BOOLEAN |
| createdAt | TIMESTAMP |

---

### students

| Column | Type |
|---------|------|
| id | UUID |
| name | VARCHAR |
| email | VARCHAR |

Relationship

```
One Student
      |
      |
Many Notifications
```

### Why PostgreSQL?

- Structured data
- Easy filtering
- Supports indexing
- Good for large datasets
- Reliable ACID transactions

### As data grows

Possible issues

- Slow queries
- Large table scans
- Higher response time

Possible improvements

- Add indexes
- Archive old notifications
- Pagination
- Database partitioning if required

---

# Stage 3

The given query is

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt ASC;
```

The query is correct but may become slow if the table contains millions of rows.

Without indexes, the database needs to scan many records before finding matching notifications.

Instead of adding indexes to every column, it is better to create indexes only on frequently searched columns.

Example

```sql
CREATE INDEX idx_student_read_created
ON notifications(studentID, isRead, createdAt);
```

This composite index helps both filtering and sorting.

### Students who received Placement notifications in the last 7 days

```sql
SELECT studentID
FROM notifications
WHERE notificationType='Placement'
AND createdAt >= NOW() - INTERVAL '7 days';
```

---

# Stage 4

Fetching notifications from the database on every page load is not efficient.

To improve performance, I would use the following approach.

### Pagination

Load only a limited number of notifications.

Example

```
10 notifications per request
```

instead of

```
All notifications
```

---

### Caching

Frequently accessed notifications can be stored in Redis so repeated requests don't always hit the database.

---

### Lazy Loading

Load more notifications only when the user scrolls or changes the page.

---

### Proper Indexing

Indexes reduce lookup time for frequently used queries.

---

### Trade-offs

Caching improves speed but cached data may become slightly outdated.

Indexes improve read performance but slightly increase insert/update time.

Pagination improves response time but requires multiple API requests.

---

# Stage 5

Sending notifications one by one to 50,000 students is slow because each notification waits for the previous one to finish.

Instead of sending directly, I would use a message queue.

Flow

```
HR
 ↓
Notification API
 ↓
Message Queue
 ↓
Multiple Workers
 ↓
Email Service + In-App Notification
```

The queue stores notification jobs and worker processes handle them in parallel.

Advantages

- Faster processing
- Better scalability
- Prevents server overload
- Failed jobs can be retried

Popular message queue options include RabbitMQ, Kafka or Redis BullMQ.

This approach allows thousands of notifications to be processed simultaneously instead of sequentially.

