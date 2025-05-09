type ModalFiltroEventosProps = {
    closeModal: () => void;
    applyFilters: () => void;
};

export default function ModalFiltroEventos({ closeModal, applyFilters }: ModalFiltroEventosProps) {
    // TODO: 
    // - Le falta su focus-trap
    // - Falta states para los inputs en general (guardar para aplicar filtros)
    // - Falta lógica para fechas y horas coherentes
    return (
        <div className="!fixed !inset-0 !bg-[#000]/60 !flex !items-center !justify-center !z-10">
          <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-xl !relative !p-6">
            
            {/* Botón X */}
            <button
              className="!absolute !top-3 !right-3 !text-gray-500 hover:!text-[var(--text-dark)]"
              onClick={closeModal}
            >
              &times;
            </button>

            {/* Título del modal */}
            <h2 className="!text-xl !font-bold !mb-4 !text-[var(--brand)] dark:!text-[var(--brand)] !text-center">
              Filtrar y ordenar eventos
            </h2>

            {/* Contenido del modal (se coloca el formato de los labels acá para aplicar a todos)*/}
            <div className="!text-[var(--text-dark)] dark:!text-[var(--text-dark)]">
              {/* Filtros */}
              <div className="!space-y-4 !mb-6 !border-b !border-[#DCDCDC] !pb-4">
                <h3 className="!text-lg !font-semibold !text-[var(--brand-light)] dark:!text-[var(--brand-light)]">
                  Filtros disponibles
                </h3>
                
                {/* Fechas y horas */}
                <div className="!grid !grid-cols-1 md:!grid-cols-2 !gap-4">
                  <div>
                    <label className="!block !text-sm !font-medium mb-1">
                      Eventos realizados desde:
                    </label>
                    <input
                      type="date"
                      className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300"
                    />
                  </div>
                  <div>
                    <label className="!block !text-sm !font-medium mb-1">
                      Eventos realizados hasta:
                    </label>
                    <input
                      type="date"
                      className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300"
                    />
                  </div>
                  <div>
                    <label className="!block !text-sm !font-medium mb-1">
                      Realizado desde las:
                    </label>
                    <select className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300">
                      <option value="">hh:mm</option>
                      {[...Array(24).keys()].map((hour) => {
                        return <option key={hour} value={hour}>{`${hour.toString().padStart(2, '0')}:00`}</option>
                      })}
                    </select>
                  </div>
                  <div>
                    <label className="!block !text-sm !font-medium mb-1">
                      Realizado hasta las:
                    </label>
                    <select className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300">
                      <option value="">hh:mm</option>
                      {[...Array(24).keys()].map((hour) => {
                        return <option key={hour} value={hour}>{`${hour.toString().padStart(2, '0')}:00`}</option>
                      })}
                    </select>
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="space-y-2 mt-4">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="!size-3.5 !mr-1"/>
                    <span>Eventos en los que estás inscrito</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="!size-3.5 !mr-1"/>
                    <span>Eventos en los que otros invitados están inscritos</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="!size-3.5 !mr-1"/>
                    <span>Eventos solo para socios</span>
                  </label>
                </div>

              </div>
              {/* Ordenamiento */}
              <div className="!space-y-4 !mb-6">
                <h3 className="!text-lg !font-semibold !text-[var(--brand-light)] dark:!text-[var(--brand-light)]">
                  Opciones de ordenamiento
                </h3>
                <div className="!flex !flex-nowrap !justify-between">
                  <label className="!block !text-sm !font-medium">
                    Orden de antiguedad
                  </label>
                  <select className="
                    !mt-1 !block !w-full !border !rounded !px-3 !py-2 !border-gray-300
                  ">
                    <option value="descendente">Del más reciente a más antiguo</option>
                    <option value="ascendente">Del más antiguo a más reciente</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="!flex !justify-center !space-x-2 !gap-4">
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand)] !text-[var(--text-light)] hover:!bg-[var(--brand)]/90 !cursor-pointer !w-36"
                onClick={applyFilters}
              >
                Aplicar filtros
              </button>
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand-light)] !text-[var(--text-light)] hover:!bg-[var(--brand-light)]/90 !cursor-pointer !w-36"
                onClick={closeModal}
              >
                Cancelar
              </button>
            </div>

          </div>
        </div>
      );
}