import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useEffect, useRef, useState } from 'react';
import "primereact/resources/themes/lara-dark-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import { FilterMatchMode } from 'primereact/api';
import { Paginator } from 'primereact/paginator';
import { OverlayPanel } from 'primereact/overlaypanel';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { FaSearch } from "react-icons/fa";

interface data {
    id: number;
    title: string;
    place_of_origin?: string;
    artist_display?: string;
    date_start?: number;
    date_end?: number;
}

const ROWS = 12;

const DataTableComponent = () => {

    const [todo, setTodo] = useState<data[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [page, setPage] = useState<number>(1);
    const [totalRecords, setTotalRecords] = useState<number>(0);
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
    const overlayRef = useRef<OverlayPanel>(null);
    const [selectCount, setSelectCount] = useState<number | null>(null);
    const [filter, setFilter] = useState({
        global: { value: "", matchMode: FilterMatchMode.CONTAINS },
    });

    useEffect(() => {
        setLoading(true);

        fetch(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=${ROWS}`)
            .then((res) => res.json())
            .then((res) => {
                setTodo(res.data);
                setTotalRecords(res.pagination.total);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [page]);

   const currentPageSelection = todo
  .filter(item => selectedIds.has(item.id))
  .map(item => item);

    const onSelectionChange = (value: data[]) => {
    setSelectedIds(prev => {
        const updated = new Set(prev);

        todo.forEach(item => updated.delete(item.id));
        value.forEach(item => updated.add(item.id));

        return updated;
    });
};


    const handleSelectN = () => {
    if (!selectCount || selectCount <= 0) return;

    setSelectedIds(prev => {
        const updated = new Set(prev);

        todo.forEach(item => updated.delete(item.id));
        todo.slice(0, selectCount).forEach(item => {
            updated.add(item.id);
        });

        return updated;
    });

    overlayRef.current?.hide();
    setSelectCount(null);
};


    return (
        <div className='h-[110vh] p-[3vh]'>

            <div className='flex items-center h-[5.5vh] w-[35vw] bg-[#0f172a] p-3 rounded-xl border border-gray-700 mb-3'>
                <FaSearch className='text-xl text-zinc-600' />
                <input
                    className='h-[5vh] w-[30vw] p-3 outline-none bg-[#0f172a]'
                    placeholder="Search Here"
                    onInput={(e: React.FormEvent<HTMLInputElement>) =>
                        setFilter({
                            global: {
                                value: (e.currentTarget as HTMLInputElement).value,
                                matchMode: FilterMatchMode.CONTAINS
                            }
                        })
                    }
                />
            </div>

            <div className="flex justify-end mb-2 text-white">
                Selected Rows: {selectedIds.size}
                <Button
                    label="Select N"
                    className="ml-3 p-button-sm"
                    onClick={(e) => overlayRef.current?.toggle(e)}
                />
            </div>

            <DataTable
                value={todo}
                loading={loading}
                filters={filter}
                selection={currentPageSelection}
                onSelectionChange={(e) => onSelectionChange(e.value)}
                dataKey="id"
                selectionMode="multiple"
            >
                <Column selectionMode="multiple" headerStyle={{ width: '3em' }} />
                <Column field="title" header="Title" sortable />
                <Column field="place_of_origin" header="Place of Origin" sortable />
                <Column field="artist_display" header="Artist Display" sortable />
                <Column field="date_start" header="Date Start" sortable />
                <Column field="date_end" header="Date End" sortable />
            </DataTable>

            <Paginator
  		first={(page - 1) * ROWS}
  		rows={ROWS}
  		totalRecords={totalRecords}
  		onPageChange={(e) => setPage(e.page + 1)}
  		pageLinkSize={5}
	/>


            <OverlayPanel ref={overlayRef}>
                <div className="mb-2 text-white">Select rows from current page</div>
                <InputNumber
                    value={selectCount}
                    onValueChange={(e) => setSelectCount(e.value ?? null)}
                    min={1}
                    max={ROWS}
                    className="mb-3"
                />
                <div className="flex justify-end gap-2">
                    <Button
                        label="Cancel"
                        className="p-button-secondary p-button-sm"
                        onClick={() => overlayRef.current?.hide()}
                    />
                    <Button
                        label="Apply"
                        className="p-button-sm"
                        onClick={handleSelectN}
                    />
                </div>
            </OverlayPanel>

        </div>
    );
};

export default DataTableComponent;
