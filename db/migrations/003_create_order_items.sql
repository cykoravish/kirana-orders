CREATE TABLE order_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(id),
    item TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'waiting'
        CHECK (status IN (
            'waiting', 'packed', 'partly_available', 'not_available'
        )),
    price INTEGER
);

CREATE INDEX order_items_order_id_idx ON order_items (order_id);
